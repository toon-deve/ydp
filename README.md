YDP E-commerce Product Catalog (React + Tailwind CSS)

นี่คือโปรเจกต์ระบบแสดงรายการสินค้า E-commerce ที่พัฒนาในฐานะ Full-stack Developer โดยใช้ React, Tailwind CSS และใช้ข้อมูลจาก FakeStore API

💡 สถาปัตยกรรมและเทคโนโลยีที่เลือกใช้ (Architecture)

เทคโนโลยี

เหตุผลในการเลือกใช้

React.js

เหมาะสำหรับ Single Page Application (SPA) และ E-commerce ที่มีการจัดการ State ของสินค้าและ Filter ที่ซับซ้อน

Tailwind CSS

ช่วยให้สามารถสร้าง Responsive Design ได้อย่างรวดเร็ว (Mobile-First) และตรงตามข้อกำหนดของดีไซน์ได้อย่างแม่นยำ

FakeStore API

ใช้สำหรับจำลอง Back-end Service ที่ง่ายต่อการเริ่มต้นและทดสอบการดึงข้อมูล

React Hooks (useMemo)

ใช้ในการ Cache ผลลัพธ์ของการ Filter และ Sorting เพื่อเพิ่ม Performance และลดการคำนวณซ้ำซ้อน

Firebase Auth (Boilerplate)

เตรียมโครงสร้างพื้นฐานสำหรับระบบยืนยันตัวตนและการใช้งานฐานข้อมูล Firestore ในอนาคต

✨ คุณสมบัติหลักของแอปพลิเคชัน (Features)

Fully Responsive Design: การแสดงผลปรับเปลี่ยนตามขนาดหน้าจอได้อย่างสมบูรณ์แบบ

Product Display: แสดงสินค้าทั้งหมดจาก API พร้อมแปลงราคาเป็นสกุลเงินบาท (THB)

Filtering & Sorting:

Search: ค้นหาด้วยชื่อสินค้า คำอธิบาย หรือหมวดหมู่

Filter: กรองสินค้าตามหมวดหมู่

Sort: จัดเรียงสินค้าตามราคา (น้อยไปมาก/มากไปน้อย) และความนิยม (Popularity)

View Toggle: สลับมุมมองระหว่าง Grid View และ List View

Detail Modal: แสดง Custom Modal รายละเอียดสินค้าเมื่อคลิกที่ Product Card

⚙️ วิธีการติดตั้งและรันโปรเจกต์

โปรเจกต์นี้ถูกออกแบบมาในรูปแบบ Single-File React Component (BrowseProducts.jsx) เพื่อให้ง่ายต่อการนำไปใช้งานในสภาพแวดล้อมที่รองรับ React และ Tailwind CSS

1. การเตรียม Repository

ตรวจสอบให้แน่ใจว่าไฟล์ที่จำเป็น (BrowseProducts.jsx, README.md, .gitignore) อยู่ในโฟลเดอร์เดียวกัน

ใช้ Git Command เพื่อ Push โค้ดขึ้น Repository:

git init
git add .
git commit -m "feat: Initial implementation of YDP Product Browser"
git remote add origin <Your_Repository_URL>
git push -u origin main


2. ข้อกำหนดเบื้องต้น

Node.js และ npm/yarn

โปรเจกต์ React พื้นฐาน (เช่น Create React App หรือ Vite) ที่ติดตั้ง Tailwind CSS ไว้แล้ว

3. การใช้งาน

คัดลอกโค้ดทั้งหมดจาก BrowseProducts.jsx ไปวางทับในไฟล์ Component หลักของคุณ (เช่น src/App.jsx)

รันโปรเจกต์ (ใน Terminal):

npm start
# หรือ
npm run dev
