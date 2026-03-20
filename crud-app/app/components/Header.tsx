"use client";

import React from 'react';
import { Avatar , AvatarGroup , AvatarIcon } from "@heroui/avatar" ;     

export default function Header() {
    const headerStyle: React.CSSProperties = {
       
        color: '#fff',
    };

    return (
        <header style={headerStyle} className="bg-gray-900">
         
            <h1 style={{ margin: 0, padding: '20px', textAlign: 'center' }}>Sistema de cadastro em CRUD App</h1>
        </header>
    );

}

