import { Layout } from "@/components/Layout";
import { User, Settings, Shield, Bell, LogOut, ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Me() {
    return (
        <Layout>
             <div className="bg-primary pt-12 pb-20 px-6">
                <div className="flex items-center gap-4">
                    <Avatar className="w-16 h-16 border-2 border-white shadow-md">
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div>
                        <h2 className="text-2xl font-bold text-black">John Doe</h2>
                        <span className="text-black/60 text-sm font-medium">Free Plan</span>
                    </div>
                </div>
            </div>

            <div className="px-6 -mt-10 space-y-4">
                {/* Stats Card */}
                <div className="bg-white rounded-2xl p-6 shadow-lg shadow-black/5 flex justify-between">
                    <div className="text-center flex-1 border-r border-gray-100">
                        <div className="text-2xl font-bold text-gray-900">12</div>
                        <div className="text-xs text-gray-400 uppercase tracking-wide font-bold mt-1">Streak</div>
                    </div>
                    <div className="text-center flex-1 border-r border-gray-100">
                        <div className="text-2xl font-bold text-gray-900">458</div>
                        <div className="text-xs text-gray-400 uppercase tracking-wide font-bold mt-1">Records</div>
                    </div>
                    <div className="text-center flex-1">
                        <div className="text-2xl font-bold text-gray-900">8</div>
                        <div className="text-xs text-gray-400 uppercase tracking-wide font-bold mt-1">Budgets</div>
                    </div>
                </div>

                {/* Menu List */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <MenuItem icon={Settings} label="Settings" />
                    <MenuItem icon={Bell} label="Notifications" badge="2" />
                    <MenuItem icon={Shield} label="Privacy & Security" />
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <MenuItem icon={LogOut} label="Log Out" isDestructive />
                </div>
                
                <p className="text-center text-xs text-gray-300 py-6">
                    Version 1.0.2
                </p>
            </div>
        </Layout>
    );
}

function MenuItem({ icon: Icon, label, badge, isDestructive }: { icon: any, label: string, badge?: string, isDestructive?: boolean }) {
    return (
        <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0">
            <div className="flex items-center gap-3">
                <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center",
                    isDestructive ? "bg-red-50 text-red-500" : "bg-gray-100 text-gray-600"
                )}>
                    <Icon className="w-4 h-4" />
                </div>
                <span className={cn(
                    "font-medium",
                    isDestructive ? "text-red-500" : "text-gray-700"
                )}>{label}</span>
            </div>
            <div className="flex items-center gap-2">
                {badge && (
                    <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                        {badge}
                    </span>
                )}
                <ChevronRight className="w-4 h-4 text-gray-300" />
            </div>
        </button>
    )
}
