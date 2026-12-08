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
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  image: "/profile.png",
  links: [
    { id: "github", title: "깃허브", url: "https://github.com/sinepenicillin/", icon: "🐱" },
    { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com", icon: "💼" },
    { id: "blog", title: "Blog", url: "https://example.com", icon: "📝" },
  ],
};
