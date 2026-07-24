import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';

interface ChatMessage {
  author: 'agent' | 'member';
  text: string;
  time: string;
}

interface SupportTopic {
  label: string;
  icon: string;
}

@Component({
  selector: 'app-live-chat',
  templateUrl: './live-chat.page.html',
  styleUrls: ['./live-chat.page.scss'],
  standalone: false,
})
export class LiveChatPage implements OnInit {
  newMessage = '';
  showAttachmentOptions = false;
  showChatOptions = false;
  isConversationLoading = true;
  readonly supportTopics: SupportTopic[] = [
    { label: 'Where is my order?', icon: 'location-outline' },
    { label: 'Payment issue', icon: 'card-outline' },
    { label: 'Delivery help', icon: 'bicycle-outline' },
  ];
  readonly messages: ChatMessage[] = [
    {
      author: 'agent',
      text: 'Hi, I am Mia from MY Member Support. How can I help you today?',
      time: '11:30 AM',
    },
  ];

  constructor(private readonly location: Location) {}

  ngOnInit(): void {
    setTimeout(() => {
      this.isConversationLoading = false;
    }, 1300);
  }

  goBack(): void {
    this.location.back();
  }

  useTopic(topic: SupportTopic): void {
    this.newMessage = topic.label;
    this.closePanels();
  }

  sendMessage(): void {
    const text = this.newMessage.trim();

    if (!text) {
      return;
    }

    this.messages.push({
      author: 'member',
      text,
      time: 'Now',
    });
    this.newMessage = '';
    this.closePanels();
  }

  toggleAttachmentOptions(): void {
    this.showAttachmentOptions = !this.showAttachmentOptions;
    this.showChatOptions = false;
  }

  toggleChatOptions(): void {
    this.showChatOptions = !this.showChatOptions;
    this.showAttachmentOptions = false;
  }

  sendAttachmentNote(type: string): void {
    this.newMessage = `${type}: `;
    this.showAttachmentOptions = false;
  }

  sendQuickReply(text: string): void {
    this.newMessage = text;
    this.showChatOptions = false;
  }

  clearChat(): void {
    this.messages.splice(1);
    this.closePanels();
  }

  private closePanels(): void {
    this.showAttachmentOptions = false;
    this.showChatOptions = false;
  }
}
