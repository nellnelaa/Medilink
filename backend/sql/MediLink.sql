-- ================================================
-- ENUM DEFINITIONS
-- ================================================
DROP TYPE IF EXISTS gender_type CASCADE;
DROP TYPE IF EXISTS vendor_status_type CASCADE;
DROP TYPE IF EXISTS order_status_type CASCADE;

CREATE TYPE gender_type AS ENUM ('male', 'female');
CREATE TYPE vendor_status_type AS ENUM ('pending', 'approved', 'rejected');
CREATE TYPE order_status_type AS ENUM ('Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled');

-- ================================================
-- TABLE DEFINITIONS
-- ================================================

CREATE TABLE users (
  id bigserial PRIMARY KEY,
  username varchar(255) UNIQUE,
  email varchar(255) UNIQUE,
  password varchar(255),
  dob date,
  gender gender_type,
  address text,
  city varchar(100),
  contact_no varchar(20),
  paypal_id varchar(255),
  profile_picture varchar(255),
  role_id int NOT NULL,
  created_at timestamp,
  updated_at timestamp,
  CONSTRAINT fk_user_role FOREIGN KEY (role_id) REFERENCES roles (id)
);

CREATE TABLE feedback (
  id bigserial PRIMARY KEY,
  user_id bigint,
  name varchar(255),
  email varchar(255),
  text text,
  created_at timestamp,
  CONSTRAINT fk_feedback_user FOREIGN KEY (user_id) REFERENCES users (id)
);

CREATE TABLE categories (
  id bigserial PRIMARY KEY,
  name varchar(100),
  description text
);

CREATE TABLE vendors (
  id bigserial PRIMARY KEY,
  user_id bigint,
  shop_name varchar(255),
  shop_description text,
  status vendor_status_type DEFAULT 'pending',
  created_at timestamp,
  CONSTRAINT fk_vendor_user FOREIGN KEY (user_id) REFERENCES users (id)
);

CREATE TABLE products (
  id bigserial PRIMARY KEY,
  name varchar(255),
  description text,
  price decimal(10,2),
  stock int,
  category_id bigint,
  vendor_id bigint,
  image_url varchar(255),
  is_active boolean DEFAULT true,
  CONSTRAINT fk_product_category FOREIGN KEY (category_id) REFERENCES categories (id),
  CONSTRAINT fk_product_vendor FOREIGN KEY (vendor_id) REFERENCES vendors (id)
);

CREATE TABLE orders (
  id bigserial PRIMARY KEY,
  user_id bigint,
  order_number varchar(50) UNIQUE,
  total_amount decimal(10,2),
  payment_method varchar(50),
  status order_status_type NOT NULL DEFAULT 'Pending',
  shipping_address text,
  order_date timestamp,
  CONSTRAINT fk_order_user FOREIGN KEY (user_id) REFERENCES users (id)
);

CREATE TABLE orders_item (
  id bigserial PRIMARY KEY,
  order_id bigint,
  product_id bigint,
  quantity int,
  price decimal(10,2),
  CONSTRAINT fk_orderitem_order FOREIGN KEY (order_id) REFERENCES orders (id),
  CONSTRAINT fk_orderitem_product FOREIGN KEY (product_id) REFERENCES products (id)
);

CREATE TABLE cart (
  id bigserial PRIMARY KEY,
  user_id bigint UNIQUE NOT NULL,
  updated_at timestamp,
  CONSTRAINT fk_cart_user FOREIGN KEY (user_id) REFERENCES users (id)
);

CREATE TABLE cart_items (
  id bigserial PRIMARY KEY,
  cart_id bigint NOT NULL,
  product_id bigint NOT NULL,
  quantity int NOT NULL,
  CONSTRAINT fk_cartitems_cart FOREIGN KEY (cart_id) REFERENCES cart (id),
  CONSTRAINT fk_cartitems_product FOREIGN KEY (product_id) REFERENCES products (id)
);
