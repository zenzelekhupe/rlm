-- New document categories. They need their own migration, because PostgreSQL cannot use an
-- enum value in the transaction that adds it.
alter type public.document_category add value if not exists 'financial_report';
alter type public.document_category add value if not exists 'sector_plan';
alter type public.document_category add value if not exists 'performance_agreement';
alter type public.document_category add value if not exists 'valuation_roll';
alter type public.document_category add value if not exists 'map';
alter type public.document_category add value if not exists 'form';
alter type public.document_category add value if not exists 'publication';
alter type public.document_category add value if not exists 'recruitment';
-- Supply chain records. The library keeps them apart, on the tender archive page.
alter type public.document_category add value if not exists 'tender_advert';
alter type public.document_category add value if not exists 'quotation';
alter type public.document_category add value if not exists 'opening_register';
alter type public.document_category add value if not exists 'bid_award';
