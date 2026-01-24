import React from 'react';
import Agent from "@/app/(root)/interview/Agent";

const Page = () => {
    return (
        <>
            <h3 className="mt-8">Interview Generation</h3>
            <Agent userName="You" userId="user1" type="generate" />
        </>
    );
};

export default Page;