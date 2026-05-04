import CustomElement from "@/components/custom-element";
import { StatisticsData } from "@/utils/data";
import StatisticItem from "./statistic-item";

export default function StatisticsSection() {
  return (
    <CustomElement as="section" className="statistics-section">
      <CustomElement className="mx-auto grid max-w-xl grid-cols-1 place-items-center items-center gap-6 md:grid-cols-2">
        {StatisticsData.map((elem, index) => (
          <StatisticItem item={elem} key={index} />
        ))}
      </CustomElement>
    </CustomElement>
  );
}
