import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out'
			},
			perspective: {
				'1000': '1000px',
				'1500': '1500px',
				'2000': '2000px'
			},
			transformStyle: {
				'preserve-3d': 'preserve-3d'
			},
			rotate: {
				'x-5': 'rotateX(5deg)',
				'x-10': 'rotateX(10deg)',
				'x-15': 'rotateX(15deg)',
				'y-5': 'rotateY(5deg)',
				'y-10': 'rotateY(10deg)',
				'y-12': 'rotateY(12deg)',
				'y-15': 'rotateY(15deg)'
			}
		}
	},
	plugins: [
		require("tailwindcss-animate"),
		function({ addUtilities }: any) {
			const newUtilities = {
				'.perspective-1000': {
					perspective: '1000px',
				},
				'.perspective-1500': {
					perspective: '1500px',
				},
				'.perspective-2000': {
					perspective: '2000px',
				},
				'.transform-style-preserve-3d': {
					'transform-style': 'preserve-3d',
				},
				'.rotateX-0': {
					transform: 'rotateX(0deg)',
				},
				'.rotateX-5': {
					transform: 'rotateX(5deg)',
				},
				'.rotateX-10': {
					transform: 'rotateX(10deg)',
				},
				'.rotateX-15': {
					transform: 'rotateX(15deg)',
				},
				'.rotateY-0': {
					transform: 'rotateY(0deg)',
				},
				'.rotateY-5': {
					transform: 'rotateY(5deg)',
				},
				'.rotateY-10': {
					transform: 'rotateY(10deg)',
				},
				'.rotateY-12': {
					transform: 'rotateY(12deg)',
				},
				'.rotateY-15': {
					transform: 'rotateY(15deg)',
				},
				'.rotate-y-12': {
					transform: 'rotateY(12deg)',
				},
				'.transform-gpu': {
					transform: 'translateZ(0)',
				},
			};
			addUtilities(newUtilities);
		},
	],
} satisfies Config;
