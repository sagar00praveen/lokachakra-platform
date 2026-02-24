import Layout from "@/components/Layout";
import { Container } from "@/components/ui/container";

export default function PostJob() {
    return (
        <Layout>
            <section className="pt-32 pb-20 bg-blue-50">
                <Container>
                    <h1 className="text-4xl font-black text-[#1a1a1a] mb-8 uppercase tracking-tight">Post a Job</h1>
                    <p className="text-xl text-gray-600 font-medium max-w-3xl">
                        Register your organization and post high-impact roles to find the right talent within our ecosystem.
                    </p>
                </Container>
            </section>
        </Layout>
    );
}
