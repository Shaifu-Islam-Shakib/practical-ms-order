CREATE TYPE "public"."order_status" AS ENUM('confirmed', 'delivered', 'pending', 'shipped', 'cancel');--> statement-breakpoint
CREATE TABLE "order" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"user_name" varchar NOT NULL,
	"user_email" varchar NOT NULL,
	"sub_total" integer DEFAULT 0,
	"tax" integer DEFAULT 0,
	"grand_total" integer DEFAULT 0,
	"status" "order_status" DEFAULT 'pending',
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "orderItem" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"order_id" uuid NOT NULL,
	"product_id" uuid NOT NULL,
	"product_name" varchar NOT NULL,
	"price" integer NOT NULL,
	"quantity" integer NOT NULL,
	"sku" varchar NOT NULL,
	"total" integer DEFAULT 0,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "orderItem" ADD CONSTRAINT "orderItem_order_id_order_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."order"("id") ON DELETE cascade ON UPDATE no action;