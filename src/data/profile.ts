export type LinkItem = {
  id: string;
  title: string;
  url: string;
  icon?: string;
};

export type Profile = {
  name: string;
  bio: string;
  image: string;
  links: LinkItem[];
};

// 지금 값은 모두 보여 주기용 더미입니다. 진짜 내용은 이 파일에서 수정하세요.
export const profile: Profile = {
  name: "고래상어",
  bio: "세계 최강 바이브 코더",
  image: "/profile.svg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com", icon: "💻" },
    { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com", icon: "💼" },
    { id: "blog", title: "Blog", url: "https://example.com", icon: "📝" },
  ],
};
