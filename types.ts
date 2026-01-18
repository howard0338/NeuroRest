import React from 'react';

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  credentials: string;
  imageUrl: string;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}