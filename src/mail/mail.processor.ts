import { Process, Processor } from '@nestjs/bull';
import type { Job } from 'bull';

import { Logger } from '@nestjs/common';

@Processor('mail')
export class MailProcessor {
  private readonly logger = new Logger(MailProcessor.name);

  @Process('send-welcome')
  handleSendWelcomeEmail(job: Job) {
    const { email } = job.data;

    this.logger.log(`Starting to process 'send-welcome' job for email: ${email}`);

    this.logger.log(`Simulating: Welcome email successfully sent to ${email}!`);
  }
}

