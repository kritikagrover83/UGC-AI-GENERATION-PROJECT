import { UploadIcon, VideoIcon, ZapIcon } from 'lucide-react';

export const featuresData = [
    {
        icon: <UploadIcon className="w-6 h-6" />,
        title: 'Smart upload',
        desc: 'Simply upload your content and let our AI do the rest.'
    },
    {
        icon: <ZapIcon className="w-6 h-6" />,
        title: 'Creative AI Studio',
        desc: 'Generate photorealistic images, lifestyle shots, and eye-catching ad creatives.'
    },
    {
        icon: <VideoIcon className="w-6 h-6" />,
        title: 'Video Synthesis',
        desc: 'Turn ideas into realistic UGC videos with AI avatars.'
    }
];

export const plansData = [
    {
        id: 'starter',
        name: 'Starter',
        price: 'Rs 355',
        desc: 'Try our basic plan.',
        credits: 25,
        features: [
            '25 Credits',
            'Standard Quality AI visuals',
            'No watermark',
            'Slower generation speed',
            'Email support'
        ]
    },
    {
        id: 'pro',
        name: 'Pro',
        price: 'Rs 500',
        desc: 'Perfect for small businesses.',
        credits: 80,
        features: [
            '80 Credits',
            'High Quality AI visuals',
            'No watermark',
            'Faster generation speed',
            'Priority support'
        ],
        popular: true
    },
    {
        id: 'ultra',
        name: 'Ultra',
        price: 'Rs 1000',
        desc: 'For growing businesses and agencies.',
        credits: 300,
        features: [
            '300 Credits',
            'Premium Quality AI visuals',
            'No watermark',
            'Fastest generation speed',
            'Chat + Email support'
        ]
    }
];

export const faqData = [
   {
    question: "What is an AI UGC Generator?",
    answer: "Our AI UGC Generator creates realistic user-generated style videos and product images using AI, helping you produce marketing content without filming or hiring creators."
},
{
    question: "How do I create AI UGC videos?",
    answer: "Simply upload your product image or provide a product link, choose your preferred style, and our AI will generate high-quality UGC videos in minutes."
},
{
    question: "Can I generate AI images for my products?",
    answer: "Yes! You can create realistic product photos, lifestyle images, and promotional creatives perfect for websites, ads, and social media."
},
{
    question: "Where can I use the generated content?",
    answer: "Your AI-generated videos and images can be used for Instagram, TikTok, Facebook, YouTube Shorts, e-commerce stores, and digital advertising campaigns."
}
];

export const footerLinks = [
    {
        title: "Quick Links",
        links: [
            { name: "Home", url: "#" },
            { name: "Features", url: "#" },
            { name: "Pricing", url: "#" },
            { name: "FAQ", url: "#" }
        ]
    },
    {
        title: "Legal",
        links: [
            { name: "Privacy Policy", url: "#" },
            { name: "Terms of Service", url: "#" }
        ]
    },
    {
        title: "Connect",
        links: [
            { name: "Twitter", url: "#" },
            { name: "LinkedIn", url: "#" },
            { name: "GitHub", url: "#" }
        ]
    }
];