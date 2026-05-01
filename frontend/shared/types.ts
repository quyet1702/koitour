export {};

// Khai báo global cho window object để Client TypeScript không báo lỗi
declare global {
  interface Window {
    __INITIAL_DATA__: any;
    __PAGE_NAME__: string;
  }
}
