import sqlite3
import os

db_path = os.path.join(os.path.dirname(__file__), 'backend', 'clearcareers.db')
conn = sqlite3.connect(db_path)
cursor = conn.cursor()

# Check if table exists
cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='onboarding_profiles'")
table_exists = cursor.fetchone()

if table_exists:
    print('✓ onboarding_profiles table exists')
    cursor.execute('SELECT COUNT(*) FROM onboarding_profiles')
    count = cursor.fetchone()[0]
    print(f'✓ Profiles in database: {count}')
    
    if count > 0:
        cursor.execute('SELECT id, name, email, contact FROM onboarding_profiles LIMIT 3')
        rows = cursor.fetchall()
        print('\nRecent profiles:')
        for row in rows:
            print(f'  ID: {row[0]}, Name: {row[1]}, Email: {row[2]}, Contact: {row[3]}')
else:
    print('✗ onboarding_profiles table not found')

conn.close()
