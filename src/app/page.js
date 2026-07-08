import Banner from "@/components/shared/Banner";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import CustomerReviews from "@/components/home/CustomerReviews";
import TopLocations from "@/components/home/TopLocations";
import RentalStatistics from "@/components/home/RentalStatistics";

export default function HomePage() {
    return (
        <div className="relative w-full overflow-hidden">
            
            {/* ১. ব্যানার সেকশন */}
            <Banner />

            {/* ২. ফিচার্ড প্রপার্টিজ সেকশন */}
            <FeaturedProperties />

            {/* ৩. হোয়াই চুজ আস সেকশন */}
            <WhyChooseUs />

            {/* ৪. কাস্টমার রিভিউ সেকশন */}
            <CustomerReviews />

            {/* ৫. টপ লোকেশনস সেকশন */}
            <TopLocations />
            {/* ৬. রেন্টাল স্ট্যাটিস্টিকস সেকশন */}
            <RentalStatistics />

        </div>
    );
}