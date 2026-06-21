import React from 'react';
import "./social-link.css"
const SocialLink = ({ href, icon }) => {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={"social-link"}
        >
            {icon}

        </a>
    );
};

export default SocialLink;