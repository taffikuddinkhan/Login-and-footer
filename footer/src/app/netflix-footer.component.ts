import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-netflix-footer',
  standalone: true,
  imports: [NgFor, NgIf],
  template: `
    <div class="netflix-footer">
      <!-- FAQ Section -->
      <div class="faq-section">
        <h2>Frequently Asked Questions</h2>
        <button class="close-btn" aria-label="Close">×</button>
        
        <div class="faq-item expanded">
          <div class="faq-question">
            <span>What is Netflix?</span>
          </div>
          <div class="faq-answer">
            <p>Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more - on thousands of internet-connected devices.</p>
            <p>You can watch as much as you want, whenever you want, without a single ad - all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!</p>
          </div>
        </div>
        
        <div class="faq-item" *ngFor="let item of faqItems" (click)="toggleFaq(item)" [class.expanded]="item.expanded">
          <div class="faq-question">
            <span>{{ item.question }}</span>
            <span class="plus-icon" [style.transform]="item.expanded ? 'rotate(45deg)' : 'rotate(0deg)'">+</span>
          </div>
          <div class="faq-answer" *ngIf="item.expanded">
            <p>{{ item.randomLine }}</p>
          </div>
        </div>
      </div>
      
      <!-- Email Signup Section -->
      <div class="email-signup">
        <p>Ready to watch? Enter your email to create or restart your membership.</p>
        <div class="email-form">
          <input type="email" placeholder="Email address" class="email-input">
          <button class="get-started-btn">Get Started ›</button>
        </div>
      </div>
      
      <!-- Questions Section -->
      <div class="questions-section">
        <p>Questions? Call <a href="tel:000-800-919-1743">000-800-919-1743</a></p>
      </div>
      
      <!-- Footer Links -->
      <div class="footer-links">
        <div class="links-grid">
          <div class="links-column">
            <a href="#">FAQ</a>
            <a href="#">Investor Relations</a>
            <a href="#">Privacy</a>
            <a href="#">Speed Test</a>
          </div>
          <div class="links-column">
            <a href="#">Help Centre</a>
            <a href="#">Jobs</a>
            <a href="#">Cookie Preferences</a>
            <a href="#">Legal Notices</a>
          </div>
          <div class="links-column">
            <a href="#">Account</a>
            <a href="#">Ways to Watch</a>
            <a href="#">Corporate Information</a>
            <a href="#">Only on Netflix</a>
          </div>
          <div class="links-column">
            <a href="#">Media Centre</a>
            <a href="#">Terms of Use</a>
            <a href="#">Contact Us</a>
          </div>
        </div>
      </div>
      
      <!-- Language Selector -->
      <div class="language-selector">
        <select class="language-dropdown">
          <option value="en">🌐 English</option>
        </select>
      </div>
      
      <!-- Netflix India -->
      <div class="netflix-country">
        <p>Netflix India</p>
      </div>
    </div>
  `,
  styles: [`
    .netflix-footer {
      background-color: #000;
      color: #757575;
      font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
      padding: 40px 20px 20px;
      width: 100%;
      max-width: none;
      margin: 0;
      box-sizing: border-box;
    }
    
    .faq-section {
      position: relative;
      margin-bottom: 40px;
    }
    
    .faq-section h2 {
      color: white;
      font-size: 32px;
      font-weight: 900;
      margin: 0 0 24px 0;
      text-align: center;
    }
    
    .close-btn {
      position: absolute;
      top: 0;
      right: 0;
      background: none;
      border: none;
      color: #757575;
      font-size: 24px;
      cursor: pointer;
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .close-btn:hover {
      color: white;
    }
    
    .faq-item {
      background-color: #2d2d2d;
      margin-bottom: 8px;
      cursor: pointer;
    }
    
    .faq-item.expanded .faq-answer {
      display: block;
    }
    
    .faq-question {
      padding: 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 18px;
      color: white;
      font-weight: 400;
    }
    
    .faq-item:hover .faq-question {
      background-color: #414141;
    }
    
    .plus-icon {
      font-size: 32px;
      font-weight: 300;
      transform: rotate(0deg);
      transition: transform 0.25s ease;
    }
    
    .faq-answer {
      display: none;
      padding: 0 24px 24px 24px;
      color: white;
      font-size: 18px;
      line-height: 1.4;
      border-top: 1px solid #000;
    }
    
    .faq-answer p {
      margin: 0 0 16px 0;
    }
    
    .faq-answer p:last-child {
      margin-bottom: 0;
    }
    
    .email-signup {
      text-align: center;
      margin-bottom: 40px;
    }
    
    .email-signup p {
      font-size: 18px;
      color: white;
      margin-bottom: 20px;
      font-weight: 400;
    }
    
    .email-form {
      display: flex;
      justify-content: center;
      gap: 0;
      max-width: 600px;
      margin: 0 auto;
    }
    
    .email-input {
      flex: 1;
      padding: 16px 16px;
      font-size: 16px;
      border: 1px solid #333;
      background-color: rgba(22, 22, 22, 0.7);
      color: white;
      border-radius: 2px 0 0 2px;
      outline: none;
      min-height: 56px;
      box-sizing: border-box;
    }
    
    .email-input::placeholder {
      color: #8c8c8c;
    }
    
    .email-input:focus {
      border-color: white;
      background-color: rgba(22, 22, 22, 0.9);
    }
    
    .get-started-btn {
      background-color: #e50914;
      color: white;
      border: none;
      padding: 16px 24px;
      font-size: 18px;
      font-weight: 400;
      cursor: pointer;
      border-radius: 0 2px 2px 0;
      min-height: 56px;
      display: flex;
      align-items: center;
      white-space: nowrap;
    }
    
    .get-started-btn:hover {
      background-color: #f40612;
    }
    
    .questions-section {
      margin-bottom: 30px;
    }
    
    .questions-section p {
      font-size: 16px;
      color: #757575;
    }
    
    .questions-section a {
      color: #757575;
      text-decoration: underline;
    }
    
    .questions-section a:hover {
      color: white;
    }
    
    .footer-links {
      margin-bottom: 40px;
    }
    
    .links-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }
    
    .links-column {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    
    .links-column a {
      color: #757575;
      text-decoration: underline;
      font-size: 13px;
      line-height: 1.2;
    }
    
    .links-column a:hover {
      color: white;
    }
    
    .language-selector {
      margin-bottom: 24px;
    }
    
    .language-dropdown {
      background-color: #000;
      color: #757575;
      border: 1px solid #757575;
      padding: 8px 32px 8px 12px;
      font-size: 13px;
      border-radius: 2px;
      cursor: pointer;
      appearance: none;
      background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23757575' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
      background-position: right 8px center;
      background-repeat: no-repeat;
      background-size: 16px;
    }
    
    .language-dropdown:hover {
      border-color: white;
      color: white;
    }
    
    .netflix-country {
      font-size: 13px;
      color: #757575;
    }
    
    .netflix-country p {
      margin: 0;
    }
    
    @media (max-width: 768px) {
      .netflix-footer {
        padding: 20px 16px;
      }
      
      .faq-section h2 {
        font-size: 24px;
      }
      
      .faq-question {
        padding: 16px;
        font-size: 16px;
      }
      
      .faq-answer {
        padding: 0 16px 16px 16px;
        font-size: 16px;
      }
      
      .links-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
      }
      
      .email-form {
        flex-direction: column;
        gap: 8px;
      }
      
      .email-input {
        border-radius: 2px;
      }
      
      .get-started-btn {
        border-radius: 2px;
        justify-content: center;
      }
    }
  `]
})
export class NetflixFooterComponent {
  faqItems = [
    { question: 'How much does Netflix cost?', expanded: false, randomLine: '' },
    { question: 'Where can I watch?', expanded: false, randomLine: '' },
    { question: 'How do I cancel?', expanded: false, randomLine: '' },
    { question: 'What can I watch on Netflix?', expanded: false, randomLine: '' },
    { question: 'Is Netflix good for kids?', expanded: false, randomLine: '' }
  ];

  private randomLinesPool: string[] = [
    'Streaming made simple. Enjoy your show!',
    'New features arrive every week—stay tuned!',
    'Tip: Download to watch offline anytime.',
    'Profiles keep your recommendations personal.',
    'Parental controls help you manage content.',
    'Try searching by genre to discover more.',
    'Your next favorite is one click away.',
  ];

  private getRandomLine(): string {
    const index = Math.floor(Math.random() * this.randomLinesPool.length);
    return this.randomLinesPool[index];
  }

  toggleFaq(item: { expanded: boolean; randomLine: string }) {
    const willExpand = !item.expanded;
    item.expanded = willExpand;
    if (willExpand && !item.randomLine) {
      item.randomLine = this.getRandomLine();
    }
  }
}


