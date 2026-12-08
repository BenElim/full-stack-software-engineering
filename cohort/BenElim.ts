
// 1. Define the CohortMember interface
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

// 2. Create a constant describing yourself
const member: CohortMember = {
  name: "Elim Benjamin",
  location: "Nakuru, Kenya",
  goals: [
    "Learn full-stack software engineering",
    "Improve my programming skills",
    "Learn JavaScript and TypeScript",
    "Build real-world software applications"
  ],
  githubUrl: "https://github.com/BenElim"
};

// 3. Create an introduction function
function introduce(member: CohortMember): string {
  return `Hello! My name is ${member.name}. I am from ${member.location}. My goals are to ${member.goals.join(", ")}.`;
}

// 4. Print your introduction
console.log(introduce(member));
