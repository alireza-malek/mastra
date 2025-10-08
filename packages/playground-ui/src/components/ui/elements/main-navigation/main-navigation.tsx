'use client';

import { useLinkComponent } from '@/lib/framework';
import { cn } from '@/lib/utils';
import { PanelRightIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

type MainNavigationProps = {
  children: React.ReactNode;
  className?: string;
};
export function MainNavigation({ children, className }: MainNavigationProps) {
  return <div className={cn('border border-blue-500', className)}>{children}</div>;
}
