import { Sermon, Series, BibleBook } from '../types';

export const mockSermons: Sermon[] = [
  {
    id: '1',
    title: '참된 제자의 길: 십자가를 지고',
    scripture: '마가복음 8:34-38',
    date: '2023.11.05',
    series: '마가복음 강해',
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDb-u9ZyhH3oj77_fpQMRFxSq4r0PBxwNPEXa4rRrYIqxNHqY0wccx2zuqDIO94V6WNBaC9NbsGxHeW8NmGhimqvKdSgRxKsv2MhCRKtJHVwIQUgfedl5_pExIqfK9kk54WrnEPTL3G3w5cYifEM_QOzewTaaFzu2Xzdq1_1kzRaAbCU_I7Z8t_c53lQ0gj1d0DvcbAoDXq_YJy9EcqeqNLFt7TV4-hPgJqnosTxC2tC7WHPBO8PosgHvvuU2HCF0uFUmRZyPY2FQyy',
    isNew: true,
    description: '예수님을 따르는 삶은 자기를 부인하고 자기 십자가를 지는 것입니다. 오늘날 우리에게 제자도는 무엇을 의미합니까?',
    tags: ['Suffering', 'Grace', 'Sovereignty', 'Hope']
  },
  {
    id: '2',
    title: '세상의 소금과 빛',
    scripture: '마태복음 5:13-16',
    date: '2023.10.29',
    series: '산상수훈 5',
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiXaCu_WecZ_PPHInRJdymUMxeIJQN4q0E300RUMfL6H4bzZ5zY43QUHb3KvXJAvjwFw7NRTK7W6D0dO7AlMzrhccbhMPRIAu4l4Ipq4af2qj9k7wrhwFKn_hYQYjlCzmZMbLKbkTVoa2dxv587iKoS_49IiXrtlFk3bdN-XThx0zUgRWoSGgdQUi5hCZzY6WcUWHOR2l8U0LsbUeEzQ-c8zCrwxmXI1M7hF2WLJX5yQhduleQwQL5oOzuc8qjImLSok0_q394n1B-',
  },
  {
    id: '3',
    title: '다윗의 범죄와 하나님의 은혜',
    scripture: '사무엘하 12:1-15',
    date: '2023.10.22',
    series: '다윗의 생애 12',
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAny7SUZah4jcSNd7uDkpA-iMmh9uxJZVABhIV1jbrAkxwnJ-3EYq0gI5XR9GUgBNmNlzW0ji2wHmJrtteK9fFD3J6RH3JTeu3BQEOH_3Fc4Zny1wKJox-F0_ykOeHvBFQDlQWiMsIMZvfKo3UPSoBHE-33owrfoqkoA2JnWPOHWamOgwWavjrWKzO-yqMSXnHDv7WMLuoTo5r7YGj2AMjFomHhkNNC6MNhZK7msv5AjJq66VH0xTJdlGOPUuxOcRNNTIMW4_irzkTb',
  },
  {
    id: '4',
    title: 'The Grace of God in Hard Times',
    scripture: 'Romans 8:28',
    date: 'Oct 15, 2023',
    series: 'Romans Exposition',
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4wqqeSpNaRN2saXYGfH-y_8164vA2_ezAwOU6iPeKWajaU4Bx2Fan-g_6Q5ISDqCboY25YYM5-whlLyg1QO6jzZl-b3GAR72r4M7ALi0u1YzWmtkt7Rq_K_UNpC10EFS6WDH534XJby8aD-LLWmLm0E1NFBJh_D_X4JUmniCf2Arv3YMebUAUnGC70Lc8MxakFArS0FiqbjOQ9RZjlqPTZZuYYSoDo6gGnG_1srYYUmeJk-4u7A1wuYcDVKjAuoM-rGetJiCNGwJh',
    duration: '45:12',
    tags: ['Suffering', 'Grace', 'Sovereignty', 'Hope']
  },
   {
    id: '5',
    title: 'Living by Faith in a Faithless World',
    scripture: 'Genesis 12:1-4',
    date: 'Oct 24, 2023',
    series: 'Genesis Series #12',
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVVlDylWQGbeyWCDcJPcMIlDjDAjiOC2Y72jCARuH6rjq5v6g7zpfEcLBEXWPdbMkusQuKFmW8RtLP57Upbum95p7HUFz5lF4fzxzNdt36iDepYxnak7ioVMbclVRqtvQhcf6p8Euvp-LdeulOwQaeRsQ0KABwPic1sEcI0a9xXqZKhCV2QzzoNIqeZ9e7xfHV-9tTER0WG5svzchf0TjUlUhkQGnbsBUsWVuxLRAekd-Vaa-HYLNPuIo3QIrFB-8U2rrqFmWZpHet',
    duration: '38:05',
    description: 'In a world that constantly shifts, how do we find a solid ground? Pastor Song explores the journey of Abraham.'
  }
];

export const mockSeries: Series[] = [
  {
    id: 's1',
    title: '로마서 강해',
    sermonCount: 42,
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCT3_TXR_7J0I6Eiqo81hxZCcU-09uGf-gh2_maFMOzficN4nGfeVq1gT6ylxjVG8HPyVb3VI03aiL_7QQ7OTEFygskvPcWxuIwveV9-7-INXK0VyA4gVHKMoCDMlidVAWKfDpN6BmxllrY0RDTrlEclF4ZG1hGH6spgWj5eJSe0gO5OrT6oi-Jx_H9ug3kJfg6Ml3PWIhcRpWWqQSp3yZFnToyW7st5t_cu5csOWaiibq8KbgZobV9NGf0MGQqG24f5Jt9A56OIabJ',
    status: 'Ongoing'
  },
  {
    id: 's2',
    title: '광야의 시간',
    sermonCount: 12,
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAg23sVg9Yd8tlZaBrKjN7pu3ji_5rIRbfok9ofUUFrssnJnDNnHQkc8YoqTFHvIc9ySZGFQ_ckzP9ljfdsQzR2DSjmvPm5LAV5Q5JgVRFiJI-oKnpNmidaLsg9MxeR9kFjWXnHOIWBifbUg4i9MQc82L21St0623ijPV-dAdpFVAd9ZoVTXpXCrPIxd2ysKXkDLPKZfy1oAE4X0hZgXrvQQMQ-4UgHHzgUn8iZzHAyQXY0sNUsEdw8FCKByLnzLNCGJRoZ2rP1ZDGp',
    status: 'Collection'
  },
  {
    id: 's3',
    title: '산상수훈',
    sermonCount: 24,
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxA-PlFEOOHBtMmA0wXF-Vx8rhzCv3ERRqhtyYCK7yflriT9uUj3glhtHFqpzGE0FLl6vGlM8zr4LnZZmINo0BRAO7WVD9HQQ_UP6-OanfKM1KBS1uVUjEZae7gDjFPJQt1fmNAv0Yy985hGTfwe69ZEKKN2CxIaY38vL_mU6V9YiD29h8FLO5GyAm1gPM-yi5N2OrrvIde-eO54PkpsDM6iqDQpPhvT2prnwmOlcEl1KQjnhwsy0ti4CPmmkI1E9bzOOJE_eZo24o',
    status: 'Completed'
  },
   {
    id: 's4',
    title: 'The Gospel of John',
    sermonCount: 35,
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfJ0pz_IUEpzoHkC4WBv1EsKqJF-VfTi8xWJx-5olo0IFh1zBBhDZmQ9Ps4ZSJlTa0vpdHOJz7jDvuVhVoNVtPxD3RngNiWhN68k5vioIHjHTxd7GfsT8VO0HordFHj_61yqmByYtqmql84cC6vNbGM-xut03H8giD8_xKKbqXJ27u4CDxac2koeSLsKZclGar53jhHnt-W1mMHB-_F24CBNMrTjEwXXL57p7NHkjcDFKInSfDiZTGYGxtMdO5w57ga56hCwRBbAWR',
  },
   {
    id: 's5',
    title: 'Psalms: Songs of the Heart',
    sermonCount: 15,
    thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmqRDxn1gWecKa8VIrE-t3mZYFh-3Jt2Iv_FgqQSk5P7K_kzgS3_m7zCLKGR1JKfsNyM8LUwOWLFRTKuPwQbli-kkuyPGjsOsZyrKURYXKoACbpG_EoNDfK0z-E-pnVFE3dJdlBU7FX_Rc1nXn7HnNGW6XtVhiFJCYkPl0seGQLflH6-34_5lO3JkDMMzEbUguDDTYxQhS-sEblACfIG39_sGPPF-NRcy7cQS41PpbhU72N6AzWc9KNYPMZ3XznkC53QvPhc6vt0bv',
  },
];

export const mockBibleBooks: BibleBook[] = [
  { name: 'Genesis', korName: '창세기', count: 45, testament: 'OT' },
  { name: 'Exodus', korName: '출애굽기', count: 32, testament: 'OT' },
  { name: 'Leviticus', korName: '레위기', count: 12, testament: 'OT' },
  { name: 'Numbers', korName: '민수기', count: 18, testament: 'OT' },
  { name: 'Deuteronomy', korName: '신명기', count: 24, testament: 'OT' },
  { name: 'Joshua', korName: '여호수아', count: 15, testament: 'OT' },
  { name: 'Judges', korName: '사사기', count: 8, testament: 'OT' },
  { name: 'Ruth', korName: '룻기', count: 4, testament: 'OT' },
  { name: '1 Samuel', korName: '사무엘상', count: 21, testament: 'OT' },
  { name: '2 Samuel', korName: '사무엘하', count: 19, testament: 'OT' },
];
