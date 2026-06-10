import { Product, CartItem } from './types';

export const collectionsProducts: Product[] = [
  {
    id: 'lumina-one-pro',
    name: 'Lumina One Pro',
    price: 2499,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBoy3cxphNc0OLDL8ZTUu_FRLfnnUrIdCrBH8nqYVXv1zslw-9QYl3ovqqh2UguCrPENblOyiIbYuDGI4foh3QjbHLDEgaxMIf_zF4muFWrUdUlKTdVwLKS4My3qoS4TO8Hf0pYsiXvYakOL1FCeSILgyjHsgqej1Cs61K2MTPUDON-bt2M3wvf6TVC-fEzjCtayEqjiorDjcVW2pBP-cv4Z6CdEZvnn8uosv8lDm_6JOnJm7D_4R3QkFJFsUfLMu6DNZjzpUthMQ',
    category: 'Cameras',
    description: 'Professional high-end mirrorless camera with a sleek metallic silver and black finish.'
  },
  {
    id: 'precision-35mm-f12',
    name: 'Precision 35mm f/1.2',
    price: 1299,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCF8eiaGKCk2xRV03M5o1TSM5aEC9jLZ5U3SqdxOmtbTbyR2q_806h8ZIYojRDxYEfrp6HGZLCzV5CqprXDdeUCj-UJkP0shgPOJj5joSwXOi2gDAjdVY50olnDL6hfJ_qpgvxm1RxXs0FLy89SVioxN-a0RNMz8nJrCdQmQxwJXf1B3Ivr6qOHDTeoH8rm85HBnDibRjwrpfQcRxlJJOLPrhEmTLo_M-070Y_n5hg133p12JC_o_k3wXLFwi043HEVOll0H7TWMw',
    category: 'Lenses',
    description: 'A premium 35mm prime camera lens with a wide aperture.'
  },
  {
    id: 'lumina-classic-edition',
    name: 'Lumina Classic Edition',
    price: 1899,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmWSQeEiRjVBjEDK0s9Ouy5MmZPi3lXKkHSF7MjsWmfp3JSxQUrvFwlh1Dwq00kEtYzlL9XgEmN0Py8aQuQsC1RxU2VVeHOrMwaxrbD3oCsw77aeV97C0Mqvnjy_jOm5g6_5WT054Bvz_Mv1E8AvPN9f1TSeTS74qhkjbQty-IjJFOP6TD_hv6vc4rLhDZif1puw1dLxOAJOQCGZrr9s6WyPF9dAQfwWAhjd42MGJSH6UHvzi-jpD1bDnWLG5XmLRlSOV9Lv-1mw',
    category: 'Cameras',
    description: 'A vintage-inspired modern digital camera with a silver and leather-wrapped body.'
  },
  {
    id: 'carbon-stealth-tripod',
    name: 'Carbon Stealth Tripod',
    price: 450,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCA6Jfbz0yOQi41Lw23GzkGhxRJakv-8hi8HgBcQYcARFKX_yacWfha1ILDXiNQrhD52KEUVS_xU6vrxt3lyh8ay0wNKvOMs1ARTdB6tF-Lzt8j-TkaWRcc9KtC8Dpu5USQlGjH1stCze0TC29oW77rwcN3a3_CE1J8fztqzUetHr0qu5k1VVh4sCdsmSUJM2VnMwd9fmCRCRzgmAde-tG4sZ1TqcntdE8mjNBoi8GbBpvXN4DDXVzvqgqTkM-KVbZobyIjtjdeRw',
    category: 'Accessories',
    description: 'A professional carbon-fiber tripod stand for high-end cameras.'
  },
  {
    id: 'obsidian-carry-ii',
    name: 'Obsidian Carry II',
    price: 320,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJsw3X-7Nofb0e7egDsvcdVO8O69963n9ldbyYSpVI1oq68cIIaHxjyHWiLjQqkk_x6g_iLBDB004amJwGlSXSdanaoBrS7vH3sBSoqCp4QAvTKWC05sgn2m4109cxKD7a0A6GY9_5ZFbKKKa_cMhtgLnY9VRxh85sD0yQ6SgcXhrsorIZt9zl4XSL1X_Up7L2cr-P6Co5DT9Qy8VVeaSXUn_XgfvoCshgsNr1MtC6ifUCNoI0XS9o6ms__Me96LtjKVR_AsX94Q',
    category: 'Accessories',
    description: 'Minimalist carry bag made of obsidian black waterproof fabric with tan leather accents.'
  },
  {
    id: 'lightburst-pro-90',
    name: 'LightBurst Pro 90',
    price: 599,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUts0TARsi8_RlX7TVwh7qD2HNQSCWK__L8qNixZkDkjDzR7cDWT6n-LVHvy88418Xr9wKgKl2zzL2a9jxWQonMYuX9RHinv1k83w_Th48etYwDirW-oeqCegUM-DqTkSjFhScN-gvbMr6n8cmnl-lUl64eEv4439xmqajwKqWr3ERDafPV54kNjU2--yicmVRMrnORBX9o5LApG538fmgZAuCBHVZJ55mU15h2lFHtX67Nov3VW_OGAyG3MdhN-W52QbZ_tDJ6A',
    category: 'Accessories',
    description: 'Professional-grade external camera flash unit with a translucent diffuser.'
  },
  {
    id: 'datacore-ultra-1tb',
    name: 'DataCore Ultra 1TB',
    price: 299,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcCEQ6RxSXLeG9SXl5RznQbUFy0zqvj9qqC6BRf1G3hwBuWk3UP5d6VWuA00CYqdsfl0WU4xNkI0wCL5cwSNuTXrC1kZd9amKL_B5wt_Jk95T8cG7QvhllnexK5sRwppaslmRjJ4JrR7-2z-dI_EKmJPnwzABpMDOkwNs7-BZ9Zjw_TSPnUd9k7lNp_nHtiqTTE1mKxE0_SPCQFWfazdAl5WAIPMc4T7lD1IGnp8Dq36Hm01vS215plPe1ipq7pa4byIbhQuD0eg',
    category: 'Accessories',
    description: 'High-performance cinematic memory card with gold-plated contacts.'
  },
  {
    id: 'signature-leather-strap',
    name: 'Signature Leather Strap',
    price: 120,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDk9lz51R53bCW9MDFtiSSF2qidxVndRuS6YnQEhiNVgn9jQIYI0oPVF6UbjR-ypa-GUTU-0-cm9JhGdcjQT4qkxUkysGdxLc_-VEJx7R9GUeOeyuAm55LY6XbvcMmulFNu8YMUV_A3THxz5-R1rbgUPzF4s2rVCgGtg3VHYQnvZS5tMxpN2O5tPJXffpvScMutdAw7iKO0wd8_iNpe8v9NfokY04oN3H4MjxYz4-I4xAOcsxkc0v3z0ii9rvHPplwFxweSkEPS0A',
    category: 'Accessories',
    description: 'Premium leather camera hand strap featuring hand-stitched detailing.'
  }
];

export const initialCart: CartItem[] = [
  {
    id: 'pre-lumina-series-one',
    name: 'Lumina Series One',
    price: 2499,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYurmgnv04WmyyAaf-RNVs5D5v77GpMVcs8MNknzosvv6eZA2H6APU2PR71x-ywE8_MM8Zgey5FkdV-RIEi0DFBciQqWNso6Mtkl35gtPg7izWkQoxXW1vxBqIHdH2btnCBHYK17WiLsBdWWrI6oZCkVtGt4mraan4fHA8fS32_AgtpqB8sNH6GiXudZHFHf4b-LD21gSpUXOwQ5-biQnWdpJBcSmQcNwM-4raCekpyd3F3OPbLU7GGhEhRVaitZIEin2TCKAWtg',
    options: {
      finish: 'Titanium Grey'
    },
    quantity: 1
  },
  {
    id: 'pre-35mm-prime',
    name: '35mm f/1.4 Prime',
    price: 899,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtJFC1PCLzI0YJ6qNLUpghQZ1jJXvxkzihELyGwDQEO149KzB7-RW1i0F1uLwNu-VmM2RJwK5SQIeyo5sgNH7dbEZTdG9ex0B4rBkYD3i2ueff66GfG0WN5e0_ZjPVoRaEZVE6ZDEiYCX5x-CgbxEBdHen3DYuH7q7sflWHUvvjOJ8mtC521DqEK3O5A2YEPx_NVzL5SFedKw-CqwbX1rJo1sUHJydndKEMv2O5kv1awTc_jTS5MIh_25Lm7Lz42a1HN2kYg0gjw',
    options: {
      mount: 'L-Mount'
    },
    quantity: 1
  }
];
