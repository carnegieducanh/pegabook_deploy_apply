import bookCategories from "../../data/BookCategories";
import { useLanguage } from "../../contexts/LanguageProvider";

// eslint-disable-next-line react/prop-types
const GenresCategory = ({ onChange, value = [], booksData }) => {
  const { t } = useLanguage();

  // Map giá trị DB (tiếng Việt) sang nhãn dịch của ngôn ngữ hiện tại
  const getCategoryLabel = (viValue) => {
    const cat = bookCategories.find((c) => c.value === viValue);
    return cat ? t(`categories.${cat.key}`) : viValue;
  };

  const categoryMap =
    Array.isArray(booksData) &&
    booksData.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = [];
      }
      acc[item.category].push(item);
      return acc;
    }, {});

  // console.log(categoryMap);

  return (
    <div className="flex flex-wrap gap-3">
      {Object.entries(categoryMap).map(([category, items]) => (
        <p
          key={category}
          className={`cursor-pointer rounded-lg border px-2 py-1 ${
            items.every((item) => value.some((v) => v._id === item._id))
              ? "bg-brand text-white"
              : ""
          }`}
          onClick={() => {
            let newValue = [...value];
            if (
              items.every((item) => newValue.some((v) => v._id === item._id))
            ) {
              // Nếu đã chọn hết -> bỏ hết
              newValue = newValue.filter(
                (v) => !items.some((item) => item._id === v._id),
              );
            } else {
              // Thêm những item chưa có
              const itemsToAdd = items.filter(
                (item) => !newValue.some((v) => v._id === item._id),
              );
              newValue = [...newValue, ...itemsToAdd];
            }
            onChange(newValue);
          }}
        >
          {getCategoryLabel(category)}
        </p>
      ))}
    </div>
  );
};

export default GenresCategory;
