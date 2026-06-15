/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Program {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  impactGoal: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  image: string;
  isUserAdded?: boolean;
}

export interface NewsArticle {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  content: string;
  image: string;
}

export interface DonationRecord {
  id: string;
  donorName: string;
  amount: number;
  currency: string;
  campaign: string;
  date: string;
  referenceNumber: string;
}

export interface VolunteerRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  program: string;
  date: string;
}
