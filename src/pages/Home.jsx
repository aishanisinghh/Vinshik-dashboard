import Card from "../components/Card";

const sample = (seed) => Array.from({ length: 8 }, (_, i) => ({ v: ((i * 7 + seed) % 10) + 2 }));

export default function Home() {
  return (
    <div className="space-y-6">
        
        {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          Welcome back, Julie <span className="wave">👋</span>
        </h1>
        <p className="text-gray-600 text-sm mt-1">
          Here’s what you need to focus on today
        </p>
      </div>

       {/* Stats Section */}  
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card title="Active Jobs" value="43.7k" delta="+12.2%" trend="up" data={sample(3)} />
        <Card title="Jobs In Progress" value="92.3k" delta="-3.1%" trend="down" data={sample(5)} />
        <Card title="Finished Jobs" value="66.3k" delta="+3.3%" trend="up" data={sample(7)} />
        <Card title="New Leads" value="92.3k" delta="+3.1%" trend="up" data={sample(9)} />
      </section>
    
    </div>
  );
}
