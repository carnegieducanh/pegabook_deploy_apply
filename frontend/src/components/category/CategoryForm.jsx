import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";

import FormField from "./FormField";
import GenresCategory from "./GenresCategory";
import useFetch from "../../hooks/useFetch";

// eslint-disable-next-line react/prop-types
const CategoryForm = ({ setSearchFormValues }) => {
  const { handleSubmit, control } = useForm({
    defaultValues: { genres: [] },
  });

  const { data } = useFetch({ url: `/all-books` }, { enabled: true });

  // useWatch theo dõi đúng field, trả về reference ổn định khi form không đổi
  const genres = useWatch({ control, name: "genres", defaultValue: [] });

  useEffect(() => {
    // Chưa load xong và chưa chọn category → không cần update
    if (!Array.isArray(data) && !(Array.isArray(genres) && genres.length > 0)) return;

    const idsToSearch =
      Array.isArray(genres) && genres.length > 0 ? genres : data;
    const newGenres = Array.isArray(idsToSearch) ? idsToSearch : [];

    // Chỉ update khi genres thực sự thay đổi để tránh re-render vô hạn
    setSearchFormValues((prev) => {
      if (prev.genres === newGenres) return prev;
      if (prev.genres.length === 0 && newGenres.length === 0) return prev;
      return { genres: newGenres };
    });
  }, [data, genres, setSearchFormValues]);

  const onSubmit = (data) => {
    console.log("dataform", JSON.stringify(data));
  };

  return (
    <div className="mb-10 py-4">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          name="genres"
          label="Genres"
          control={control}
          Component={GenresCategory}
          componentProps={{ booksData: data }}
        />
      </form>
    </div>
  );
};

export default CategoryForm;
