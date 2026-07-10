from PIL import Image, ImageDraw


VALUE = "MY-1680-0250"
SOURCE = r"C:\Users\User\AppData\Local\Temp\codex-clipboard-5c01afb2-063f-431e-bb07-d924cb41d8e3.png"
OUTPUT = r"C:\Users\User\Desktop\myapp\my\member-card-real-qr.png"


def gf_tables():
    exp = [0] * 512
    log = [0] * 256
    x = 1
    for i in range(255):
        exp[i] = x
        log[x] = i
        x <<= 1
        if x & 0x100:
            x ^= 0x11D
    for i in range(255, 512):
        exp[i] = exp[i - 255]
    return exp, log


EXP, LOG = gf_tables()


def gf_mul(a, b):
    if a == 0 or b == 0:
        return 0
    return EXP[LOG[a] + LOG[b]]


def rs_generator(degree):
    poly = [1]
    for i in range(degree):
        nxt = [0] * (len(poly) + 1)
        for j, coef in enumerate(poly):
            nxt[j] ^= gf_mul(coef, EXP[i])
            nxt[j + 1] ^= coef
        poly = nxt
    return poly


def rs_ecc(data, degree):
    gen = rs_generator(degree)
    rem = [0] * degree
    for b in data:
        factor = b ^ rem[0]
        rem = rem[1:] + [0]
        for i in range(degree):
            rem[i] ^= gf_mul(gen[i + 1], factor)
    return rem


def append_bits(bits, val, count):
    for i in range(count - 1, -1, -1):
        bits.append((val >> i) & 1)


def qr_codewords(text):
    raw = text.encode("iso-8859-1")
    bits = []
    append_bits(bits, 0b0100, 4)
    append_bits(bits, len(raw), 8)
    for b in raw:
        append_bits(bits, b, 8)
    for _ in range(min(4, 152 - len(bits))):
        bits.append(0)
    while len(bits) % 8:
        bits.append(0)
    pads = [0xEC, 0x11]
    data = []
    for i in range(0, len(bits), 8):
        val = 0
        for bit in bits[i : i + 8]:
            val = (val << 1) | bit
        data.append(val)
    pad_i = 0
    while len(data) < 19:
        data.append(pads[pad_i % 2])
        pad_i += 1
    return data + rs_ecc(data, 7)


def set_square(m, r, c, size, val, res):
    for y in range(r, r + size):
        for x in range(c, c + size):
            m[y][x] = val
            res[y][x] = True


def add_finder(m, res, r, c):
    for y in range(r - 1, r + 8):
        for x in range(c - 1, c + 8):
            if 0 <= y < 21 and 0 <= x < 21:
                m[y][x] = 0
                res[y][x] = True
    set_square(m, r, c, 7, 1, res)
    set_square(m, r + 1, c + 1, 5, 0, res)
    set_square(m, r + 2, c + 2, 3, 1, res)


def format_bits(error_level=1, mask=0):
    data = (error_level << 3) | mask
    v = data << 10
    gen = 0b10100110111
    for i in range(14, 9, -1):
        if (v >> i) & 1:
            v ^= gen << (i - 10)
    return ((data << 10) | v) ^ 0b101010000010010


def make_matrix(text):
    m = [[0 for _ in range(21)] for _ in range(21)]
    res = [[False for _ in range(21)] for _ in range(21)]
    add_finder(m, res, 0, 0)
    add_finder(m, res, 0, 14)
    add_finder(m, res, 14, 0)
    for i in range(8, 13):
        m[6][i] = m[i][6] = (i + 1) % 2
        res[6][i] = res[i][6] = True
    m[13][8] = 1
    res[13][8] = True
    for i in range(9):
        if i != 6:
            res[8][i] = res[i][8] = True
            res[8][20 - i] = res[20 - i][8] = True

    bits = []
    for b in qr_codewords(text):
        append_bits(bits, b, 8)
    bit_i = 0
    upward = True
    for col in range(20, 0, -2):
        if col == 6:
            col -= 1
        rows = range(20, -1, -1) if upward else range(21)
        for row in rows:
            for c in (col, col - 1):
                if not res[row][c]:
                    bit = bits[bit_i] if bit_i < len(bits) else 0
                    if (row + c) % 2 == 0:
                        bit ^= 1
                    m[row][c] = bit
                    bit_i += 1
        upward = not upward

    fmt = format_bits(1, 0)
    pos1 = [(8, 0), (8, 1), (8, 2), (8, 3), (8, 4), (8, 5), (8, 7), (8, 8),
            (7, 8), (5, 8), (4, 8), (3, 8), (2, 8), (1, 8), (0, 8)]
    pos2 = [(20, 8), (19, 8), (18, 8), (17, 8), (16, 8), (15, 8), (14, 8),
            (8, 13), (8, 14), (8, 15), (8, 16), (8, 17), (8, 18), (8, 19), (8, 20)]
    for i in range(15):
        bit = (fmt >> i) & 1
        r, c = pos1[i]
        m[r][c] = bit
        r, c = pos2[i]
        m[r][c] = bit
    return m


def main():
    base = Image.open(SOURCE).convert("RGBA")
    draw = ImageDraw.Draw(base)
    draw.rounded_rectangle((50, 168, 260, 378), radius=4, fill=(255, 255, 255, 255))

    matrix = make_matrix(VALUE)
    module = 7
    quiet = 4
    size = (21 + quiet * 2) * module
    qr = Image.new("RGBA", (size, size), (255, 255, 255, 255))
    qd = ImageDraw.Draw(qr)
    red = (184, 9, 26, 255)
    for y, row in enumerate(matrix):
        for x, val in enumerate(row):
            if val:
                x0 = (x + quiet) * module
                y0 = (y + quiet) * module
                qd.rectangle((x0, y0, x0 + module - 1, y0 + module - 1), fill=red)
    qr = qr.resize((190, 190), Image.Resampling.NEAREST)
    base.alpha_composite(qr, (60, 178))
    base.save(OUTPUT)
    print(OUTPUT)


if __name__ == "__main__":
    main()
