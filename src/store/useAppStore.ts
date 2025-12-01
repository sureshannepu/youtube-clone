import { create } from 'zustand';

interface AppState {
    isCollapsed: boolean;
    category: number;
    theme: 'light' | 'dark';
    toggleSidebar: () => void;
    setCategory: (category: number) => void;
    setIsCollapsed: (isCollapsed: boolean) => void;
    toggleTheme: () => void;
}

export const useAppStore = create<AppState>((set) => ({
    isCollapsed: false,
    category: 0,
    theme: 'light',
    toggleSidebar: () => set((state) => ({ isCollapsed: !state.isCollapsed })),
    setCategory: (category) => set({ category }),
    setIsCollapsed: (isCollapsed) => set({ isCollapsed }),
    toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
}));
