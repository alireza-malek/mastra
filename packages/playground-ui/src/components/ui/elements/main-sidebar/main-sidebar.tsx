'use client';

import { useLinkComponent } from '@/lib/framework';
import { cn } from '@/lib/utils';
import { PanelRightIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

type MainSidebarProps = {
  children: React.ReactNode;
  className?: string;
};
export function MainSidebar({ children, className }: MainSidebarProps) {
  return <div className={cn('border border-red-500', className)}>{children}</div>;
}
