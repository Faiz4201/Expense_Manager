import { Layout } from "@/components/Layout";
import { FileText, Download } from "lucide-react";

export default function Reports() {
    return (
        <Layout>
            <div className="bg-primary p-6 pb-12">
                <h1 className="text-xl font-bold text-black">Reports</h1>
            </div>
            
            <div className="px-6 -mt-6">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-6">
                    <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                        <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                            <FileText className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900">Monthly Statement</h3>
                            <p className="text-sm text-gray-500 mt-1">
                                Download a detailed PDF summary of your income and expenses for this month.
                            </p>
                            <button className="mt-4 flex items-center text-sm font-bold text-primary hover:underline">
                                <Download className="w-4 h-4 mr-1" /> Download PDF
                            </button>
                        </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                        <div className="bg-green-100 p-3 rounded-full text-green-600">
                            <FileText className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900">Annual Summary</h3>
                            <p className="text-sm text-gray-500 mt-1">
                                Get a complete overview of your financial year.
                            </p>
                            <button className="mt-4 flex items-center text-sm font-bold text-primary hover:underline">
                                <Download className="w-4 h-4 mr-1" /> Download CSV
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
