import React from 'react';
import {Show, SignInButton, SignUpButton, UserButton} from '@clerk/nextjs'
const Header = () => {
    return (
        <header className="fixed top-0 w-full border-b border-stone-200 bg-stone-50/80 backdrop-blur-md z-50 supports-backdrop-filter:bg-stone-50/60">
            <nav className="container mx-auto px-4 h-18 flex items-center justify-between">
                Logo
                <div>Nav Links</div>

                <div className="flex items-center space-x-4">
                    <Show when="signed-out">
                        <SignInButton mode="modal">
                            <button variant="ghost"
                            className="text-stone-600 hover:text-orange-600 hover:bg-orange-50 font-medium">Sign In</button>
                        </SignInButton>

                        <SignUpButton mode="modal">
                            <button variant="primary" className="rounded-full px-6 bg-orange-500 py-2">
                            Get Started
                            </button>
                        </SignUpButton>
                        </Show>
                        <Show when="signed-in">
                        <UserButton />
                    </Show>
                </div>
            
            </nav>
        </header>
    );
};

export default Header;