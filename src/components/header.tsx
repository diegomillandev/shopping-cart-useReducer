interface HeaderProps {
  totalItems: number | undefined;
}

export const Header = ({ totalItems }: HeaderProps) => {
  return (
    <header className="bg-slate-700 py-3 px-4 md:px-0">
      <div className="flex justify-between items-center container mx-auto">
        <span>
          <h1 className="text-3xl font-bold text-white">My Store</h1>
        </span>
        <div className="text-white p-2 rounded-full relative">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-shopping-cart-icon lucide-shopping-cart"
          >
            <circle cx="8" cy="21" r="1" />
            <circle cx="19" cy="21" r="1" />
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
          </svg>
          {totalItems ? (
            <span className="absolute -top-0.5 -right-0.5 bg-red-600 text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {totalItems}
            </span>
          ) : null}
        </div>
      </div>
    </header>
  );
};
