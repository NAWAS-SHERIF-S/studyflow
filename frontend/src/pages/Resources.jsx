import { Card, CardContent, CardHeader, CardTitle } from '../components/Card';
import Button from '../components/Button';
import { Book, Video, ExternalLink, GraduationCap, Search } from 'lucide-react';

const Resources = () => {
    const resources = [
        {
            id: 1,
            title: "Introduction to Quantum Physics",
            type: "video",
            platform: "YouTube",
            duration: "15 min",
            category: "Physics",
            url: "#"
        },
        {
            id: 2,
            title: "Advanced Calculus: A Complete Guide",
            type: "book",
            platform: "OpenLibrary",
            pages: "320 pp",
            category: "Mathematics",
            url: "#"
        },
        {
            id: 3,
            title: "Machine Learning for Beginners",
            type: "article",
            platform: "Medium",
            readTime: "8 min read",
            category: "Computer Science",
            url: "#"
        },
        {
            id: 4,
            title: "The History of Ancient Rome",
            type: "podcast",
            platform: "Spotify",
            duration: "45 min",
            category: "History",
            url: "#"
        }
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100">Smart Resources</h1>
                    <p className="text-stone-500 dark:text-stone-400">AI-curated materials to boost your learning.</p>
                </div>
                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search resources..."
                        className="glass-input w-full pl-10 pr-4 py-2"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resources.map((item) => (
                    <Card key={item.id} className="group hover:-translate-y-1 transition-all">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg text-orange-600 dark:text-orange-400">
                                    {item.type === 'video' && <Video size={20} />}
                                    {item.type === 'book' && <Book size={20} />}
                                    {item.type === 'article' && <ExternalLink size={20} />}
                                    {item.type === 'podcast' && <GraduationCap size={20} />}
                                </div>
                                <span className="text-xs font-medium px-2 py-1 bg-stone-100 dark:bg-stone-800 rounded-full text-stone-600 dark:text-stone-400">
                                    {item.category}
                                </span>
                            </div>

                            <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 mb-2 group-hover:text-orange-600 transition-colors">
                                {item.title}
                            </h3>

                            <div className="flex items-center text-sm text-stone-500 dark:text-stone-500 mb-6">
                                <span>{item.platform}</span>
                                <span className="mx-2">•</span>
                                <span>{item.duration || item.pages || item.readTime}</span>
                            </div>

                            <Button variant="outline" className="w-full">
                                View Resource
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Resources;
