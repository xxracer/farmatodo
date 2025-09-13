import { supabase } from './supabaseClient';
import * as dotenv from 'dotenv';

dotenv.config();

async function setupStorage() {
  try {
    // Check if the bucket "companies" already exists
    const { data: buckets, error: listError } = await supabase.storage.listBuckets();
    if (listError) {
      console.error('Error listing buckets:', listError.message);
      return;
    }

    const bucketExists = buckets.some((bucket) => bucket.name === 'companies');

    if (!bucketExists) {
      console.log('Bucket "companies" not found. Creating it now...');
      const { data, error } = await supabase.storage.createBucket('companies', {
        public: true, // Make bucket public for easy access to logos
      });

      if (error) {
        console.error('Error creating bucket:', error.message);
      } else {
        console.log('Bucket "companies" created successfully:', data);
      }
    } else {
      console.log('Bucket "companies" already exists.');
    }
  } catch (error) {
    if (error instanceof Error) {
        console.error('An unexpected error occurred:', error.message);
    } else {
        console.error('An unexpected error occurred:', error);
    }
  }
}

// You can run this script manually via a command, or call this function
// from an appropriate place in your application's startup sequence.
setupStorage();
