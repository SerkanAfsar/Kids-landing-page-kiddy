import CustomElement from "@/components/custom-element";

export type AboutUsCounterProps = {
  title: string;
  count: number;
};

export default function AboutUsCounter({
  item,
}: {
  item: AboutUsCounterProps;
}) {
  return (
    <CustomElement className="item-count">
      <span>{item.count}</span>
      <p className="max-w-36.5">{item.title}</p>
    </CustomElement>
  );
}
