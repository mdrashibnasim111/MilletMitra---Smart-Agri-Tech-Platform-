
'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface MenuItem {
  label: string;
  ariaLabel: string;
  link: string;
}

interface SocialItem {
  label: string;
  link: string;
}

interface StaggeredMenuProps {
  items: MenuItem[];
  socialItems?: SocialItem[];
  position?: 'left' | 'right';
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  menuButtonColor?: string;
  openMenuButtonColor?: string;
  changeMenuColorOnOpen?: boolean;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
}

export default function StaggeredMenu({
  items,
  socialItems,
  position = 'left',
  displaySocials = false,
  displayItemNumbering = false,
  menuButtonColor = '#000',
  openMenuButtonColor = '#000',
  changeMenuColorOnOpen = true,
  onMenuOpen,
  onMenuClose,
}: StaggeredMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      onMenuOpen?.();
    } else {
      document.body.style.overflow = 'auto';
      onMenuClose?.();
    }
  }, [isOpen, onMenuOpen, onMenuClose]);

  const menuButtonLineColor =
    changeMenuColorOnOpen && isOpen ? openMenuButtonColor : menuButtonColor;

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <>
      <button
        aria-label="Toggle menu"
        onClick={toggleMenu}
        className="z-50 flex h-6 w-6 flex-col items-center justify-center gap-[5px]"
      >
        <span
          className={cn(
            'h-[2px] w-full transform rounded-full transition-transform duration-300',
            isOpen ? 'translate-y-[7px] rotate-45' : 'translate-y-0 rotate-0'
          )}
          style={{ backgroundColor: menuButtonLineColor }}
        />
        <span
          className={cn(
            'h-[2px] w-full rounded-full transition-opacity duration-300',
            isOpen ? 'opacity-0' : 'opacity-100'
          )}
          style={{ backgroundColor: menuButtonLineColor }}
        />
        <span
          className={cn(
            'h-[2px] w-full transform rounded-full transition-transform duration-300',
            isOpen ? '-translate-y-[7px] -rotate-45' : 'translate-y-0 rotate-0'
          )}
          style={{ backgroundColor: menuButtonLineColor }}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-sm"
          >
            <div className="container mx-auto flex h-full flex-col justify-between px-4 py-20">
              <nav>
                <ul>
                  {items.map((item, i) => (
                    <motion.li
                      key={item.label}
                      variants={menuVariants}
                      initial="hidden"
                      animate="visible"
                      transition={{ delay: 0.1 * (i + 1), ease: 'easeInOut' }}
                      className="text-4xl font-bold"
                    >
                      <Link href={item.link} passHref legacyBehavior>
                        <a
                          onClick={toggleMenu}
                          aria-label={item.ariaLabel}
                          className="flex items-center gap-4 py-2"
                        >
                          {displayItemNumbering && (
                            <span className="text-primary text-2xl font-mono">0{i + 1}</span>
                          )}
                          {item.label}
                        </a>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              {displaySocials && socialItems && (
                <motion.div
                    variants={menuVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 0.1 * (items.length + 1), ease: 'easeInOut' }}
                >
                    <ul className="flex flex-wrap gap-x-6 gap-y-2">
                        {socialItems.map(item => (
                            <li key={item.label}>
                                <a
                                    href={item.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-lg font-medium text-muted-foreground hover:text-primary transition-colors"
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
