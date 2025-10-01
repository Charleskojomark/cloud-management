# LibraryCloud Management System

A modern, full-stack library management system built with HTML, CSS, and JavaScript, using localStorage as the database. Features complete authentication, user management, and settings configuration.

## 🚀 Features

### 🔐 Authentication System
- **Login Page**: Secure user authentication
- **Sign Up Page**: New user registration with role selection
- **Session Management**: Persistent login with localStorage
- **Password Protection**: Secure credential storage
- **Role-Based Access**: Admin, Librarian, and Patron roles

### 📊 Dashboard
- **Real-time Statistics**: Dynamic calculation from localStorage
- **Total Books**: Aggregate count of all library books
- **Available Books**: Current availability tracking
- **Books Borrowed**: Active borrowing statistics
- **Active Patrons**: Live patron count
- **Recent Activity**: Real-time borrowing and return tracking
- **Quick Stats**: Digital resources, circulation rate, member activity
- **Overdue Alerts**: Automatic overdue book notifications

### 📚 Library Catalog
- **Full CRUD Operations**: Create, Read, Update, Delete books
- **Advanced Search**: Filter by title, author, or ISBN
- **Borrow/Return System**: One-click book circulation
- **Book Details**: Complete ISBN, category, and availability tracking
- **Status Indicators**: Visual badges (Available, Borrowed, Reserved)
- **Dynamic Updates**: All data loaded from localStorage
- **Activity Logging**: Automatic tracking of all book operations

### 💾 Digital Resources
- **E-Books Collection**: Browse digital book library
- **Research Papers**: Access academic papers and journals
- **Online Courses**: View video course catalog
- **Download Statistics**: Track popular downloads
- **File Information**: Format, size, and download count
- **Trending Indicators**: Highlight popular resources

### 👥 User Management
- **User Dashboard**: View all system users
- **User Statistics**: Total, active, admin, librarian, and patron counts
- **Add Users**: Create new users with role assignment
- **Toggle Status**: Activate/deactivate user accounts
- **Delete Users**: Remove users from the system
- **Role Management**: Admin, Librarian, Patron roles
- **User Cards**: Visual display with avatars and details

### ⚙️ Settings
- **General Settings**: Configure library name and policies
- **Borrowing Period**: Set loan duration (days)
- **Max Books**: Limit books per patron
- **Late Fees**: Configure daily late fees
- **Notifications**: Toggle email notifications
- **Auto-Renew**: Enable automatic renewals
- **Theme Selection**: Light, Dark, or Auto theme
- **Account Management**: View current user and logout

### 📱 Mobile Responsive
- **Fully Responsive**: Works on all device sizes
- **Mobile Navigation**: Grid-based nav for small screens
- **Touch-Friendly**: Optimized for touch interactions
- **Adaptive Layouts**: Stacked layouts on mobile
- **Responsive Modals**: Full-screen modals on mobile
- **Flexible Grids**: Auto-adjusting card layouts

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Storage**: Browser localStorage (No backend required!)
- **Design**: Custom CSS with modern gradients and animations
- **Icons**: Unicode emoji icons
- **Authentication**: Client-side with localStorage
- **Data Management**: JSON-based localStorage database

## 📁 File Structure

```
LibraryCloud/
│
├── index.html          # Main application dashboard
├── login.html          # Login page
├── signup.html         # Registration page
├── styles.css          # Main application styles
├── auth.css           # Authentication page styles
├── app.js             # Main application logic
├── auth.js            # Authentication logic
└── README.md          # Documentation
```

## 🚀 Getting Started

### Quick Start
1. **Download** all project files to a folder
2. **Open** `login.html` in a modern web browser
3. **Sign up** for a new account or use default credentials
4. **Start managing** your library!

### Default Credentials
```
Admin Account:
Email: admin@library.com
Password: admin123

Librarian Account:
Email: librarian@library.com
Password: lib123
```

No installation, server, or database setup required!

## Usage Guide

### Adding a New Book
1. Navigate to the **Catalog** page
2. Click the **"+ Add New Book"** button
3. Fill in the book details:
   - Title
   - Author
   - ISBN
   - Category
   - Total copies
   - Available copies
4. Click **"Add Book"** to save

### Borrowing a Book
1. Go to the **Catalog** page
2. Find the book you want to borrow
3. Click the **"Borrow"** button
4. The system will update availability automatically

### Returning a Book
1. Navigate to the **Catalog** page
2. Find the borrowed book
3. Click the **"Return"** button
4. The book becomes available again

### Searching for Books
1. Use the search bar on the **Catalog** page
2. Type the title, author, or ISBN
3. Results filter automatically as you type

### Viewing Digital Resources
1. Click on **Digital Resources** in the sidebar
2. Browse E-Books, Research Papers, or Online Courses
3. View download statistics and file information

## Data Storage

All data is stored in the browser's localStorage:

- **Books**: Complete catalog with availability tracking
- **Activities**: Recent borrowing and return history
- **Digital Resources**: E-books, papers, and courses
- **Patrons**: Active patron count

### Default Data

The system comes pre-loaded with sample data:
- 6 classic books (The Great Gatsby, 1984, etc.)
- Recent activity log
- Digital resources collection
- 1,892 active patrons

### Data Persistence

- Data persists across browser sessions
- Survives page refreshes
- Stored locally on your device
- No server or database required

## Browser Compatibility

Works on all modern browsers:
- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

## Responsive Design

The application is fully responsive:
- **Desktop**: Full sidebar navigation with grid layouts
- **Tablet**: Optimized grid columns
- **Mobile**: Stacked layout with collapsible navigation

## Features Breakdown

### Dashboard Statistics
- Real-time calculation of book statistics
- Dynamic activity feed
- Progress bars for quick stats
- Alert system for overdue books

### Catalog Management
- CRUD operations (Create, Read, Update, Delete)
- Real-time search filtering
- Status-based color coding
- Availability tracking

### Digital Resources
- Categorized resource display
- Download statistics
- File format and size information
- Trending indicators

## Customization

### Adding New Categories
Edit the category dropdown in `index.html`:
```html
<option value="Your Category">Your Category</option>
```

### Changing Color Scheme
Modify the gradient colors in `styles.css`:
```css
.stat-card-blue {
    background: linear-gradient(135deg, #your-color-1 0%, #your-color-2 100%);
}
```

### Adding New Pages
1. Add navigation item in sidebar
2. Create page section in HTML
3. Add navigation logic in JavaScript

## Future Enhancements

Potential features to add:
- User authentication
- Advanced search filters
- Book reservations
- Email notifications
- Export/Import data
- Print reports
- Multi-language support
- Dark mode theme

## Troubleshooting

### Data Not Saving
- Ensure browser allows localStorage
- Check browser privacy settings
- Try a different browser

### Search Not Working
- Clear browser cache
- Refresh the page
- Check JavaScript console for errors

### Styling Issues
- Ensure all files are in the same directory
- Check that `styles.css` is properly linked
- Clear browser cache

## License

This project is open source and available for educational purposes.

## Credits

Designed and developed as a modern library management solution using vanilla JavaScript and localStorage for data persistence.

---

**Enjoy managing your library with LibraryCloud! 📚**
