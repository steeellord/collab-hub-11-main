import Header from "@/components/Header";
import MentorCard from "@/components/MentorCard";

const mockMentors = [
  {
    id: 1,
    name: "Dr. Anil Kumar",
    expertise: "Machine Learning, Natural Language Processing",
    availability: "Open" as const,
    teamsSupervised: 2,
  },
  {
    id: 2,
    name: "Dr. Priya Sharma",
    expertise: "Internet of Things (IoT), Embedded Systems",
    availability: "Open" as const,
    teamsSupervised: 1,
  },
  {
    id: 3,
    name: "Dr. Ramesh Mehta",
    expertise: "Blockchain, Cryptography",
    availability: "Closed" as const,
    teamsSupervised: 2,
  },
  {
    id: 4,
    name: "Dr. Sushmita Rao",
    expertise: "Data Analytics, Big Data",
    availability: "Open" as const,
    teamsSupervised: 0,
  },
  {
    id: 5,
    name: "Dr. Kavita Nair",
    expertise: "Machine Learning, Natural Language Processing",
    availability: "Open" as const,
    teamsSupervised: 1,
  },
];

const Mentors = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header searchPlaceholder="look for Mentor..." />

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-primary mb-8">Available Mentors</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockMentors.map((mentor) => (
            <MentorCard key={mentor.id} {...mentor} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Mentors;
