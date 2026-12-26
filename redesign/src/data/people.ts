import type { ImageMetadata } from 'astro'
import rauno from '../assets/people/rauno-arike.jpeg'
import dennis from '../assets/people/dennis.webp'
import vlad from '../assets/people/vlad.webp'
import joey from '../assets/people/joey.webp'
import rohan from '../assets/people/rohan-subramani.jpeg'
import francis from '../assets/people/francis-rhys-ward.webp'

export interface Person {
  name: string
  role: string
  img: ImageMetadata
  url: string
}

export const team: Person[] = [
  { name: 'Rauno Arike', role: 'Executive Director', img: rauno, url: 'https://www.lesswrong.com/users/rauno-arike' },
  { name: 'Joey Yudelson', role: 'Research Director', img: joey, url: 'https://www.lesswrong.com/users/joey-yudelson' },
  { name: 'Dennis Akar', role: 'Research Scientist', img: dennis, url: 'https://www.lesswrong.com/users/dennis-akar' },
  { name: 'Vladimir Ivanov', role: 'Research Scientist', img: vlad, url: 'https://www.lesswrong.com/users/vladimir-ivanov' },
]

export const advisors: Person[] = [
  { name: 'Rohan Subramani', role: 'Founder of Aether; Coefficient Giving', img: rohan, url: 'https://rohansubramani.github.io/home/' },
  { name: 'Francis Rhys Ward', role: 'Arrow Research', img: francis, url: 'https://francisrhysward.wordpress.com/' },
]
