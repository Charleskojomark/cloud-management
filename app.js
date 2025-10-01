// Library Management System - Main Application
class LibrarySystem {
    constructor() {
        this.checkAuthentication();
        this.initializeData();
        this.initializeEventListeners();
        this.loadUserInfo();
        this.renderDashboard();
        this.renderCatalog();
        this.renderDigitalResources();
        this.renderUserManagement();
        this.renderSettings();
    }

    // Check if user is authenticated
    checkAuthentication() {
        const currentUser = localStorage.getItem('currentUser');
        if (!currentUser) {
            window.location.href = 'login.html';
        }
    }

    // Load user information
    loadUserInfo() {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (currentUser) {
            // Update user display in sidebar if element exists
            const userDisplay = document.getElementById('user-display');
            if (userDisplay) {
                userDisplay.textContent = currentUser.fullname;
            }
        }
    }

    // Initialize data from localStorage or create default data
    initializeData() {
        // Initialize books
        if (!localStorage.getItem('books')) {
            const defaultBooks = [
                {
                    id: 1,
                    title: 'The Great Gatsby',
                    author: 'F. Scott Fitzgerald',
                    isbn: '978-0-7432-7356-5',
                    category: 'Classic Literature',
                    total: 5,
                    available: 3,
                    status: 'Available'
                },
                {
                    id: 2,
                    title: '1984',
                    author: 'George Orwell',
                    isbn: '978-0-452-28423-4',
                    category: 'Dystopian Fiction',
                    total: 4,
                    available: 0,
                    status: 'Borrowed'
                },
                {
                    id: 3,
                    title: 'To Kill a Mockingbird',
                    author: 'Harper Lee',
                    isbn: '978-0-06-112008-4',
                    category: 'Classic Literature',
                    total: 6,
                    available: 2,
                    status: 'Available'
                },
                {
                    id: 4,
                    title: 'Pride and Prejudice',
                    author: 'Jane Austen',
                    isbn: '978-0-14-143951-8',
                    category: 'Romance',
                    total: 7,
                    available: 4,
                    status: 'Available'
                },
                {
                    id: 5,
                    title: 'The Catcher in the Rye',
                    author: 'J.D. Salinger',
                    isbn: '978-0-316-76948-0',
                    category: 'Coming of Age',
                    total: 3,
                    available: 1,
                    status: 'Reserved'
                },
                {
                    id: 6,
                    title: 'Brave New World',
                    author: 'Aldous Huxley',
                    isbn: '978-0-06-085052-4',
                    category: 'Science Fiction',
                    total: 4,
                    available: 3,
                    status: 'Available'
                }
            ];
            localStorage.setItem('books', JSON.stringify(defaultBooks));
        }

        // Initialize activities
        if (!localStorage.getItem('activities')) {
            const defaultActivities = [
                {
                    id: 1,
                    bookTitle: 'The Great Gatsby',
                    patron: 'John Smith',
                    action: 'borrowed',
                    time: '2 hours ago',
                    timestamp: Date.now() - 2 * 60 * 60 * 1000
                },
                {
                    id: 2,
                    bookTitle: '1984',
                    patron: 'Sarah Johnson',
                    action: 'returned',
                    time: '3 hours ago',
                    timestamp: Date.now() - 3 * 60 * 60 * 1000
                },
                {
                    id: 3,
                    bookTitle: 'To Kill a Mockingbird',
                    patron: 'Mike Wilson',
                    action: 'borrowed',
                    time: '5 hours ago',
                    timestamp: Date.now() - 5 * 60 * 60 * 1000
                },
                {
                    id: 4,
                    bookTitle: 'Pride and Prejudice',
                    patron: 'Emily Davis',
                    action: 'due today',
                    time: 'Today',
                    timestamp: Date.now()
                },
                {
                    id: 5,
                    bookTitle: 'The Catcher in the Rye',
                    patron: 'David Brown',
                    action: 'overdue',
                    time: 'Yesterday',
                    timestamp: Date.now() - 24 * 60 * 60 * 1000
                }
            ];
            localStorage.setItem('activities', JSON.stringify(defaultActivities));
        }

        // Initialize digital resources
        if (!localStorage.getItem('digitalResources')) {
            const defaultResources = {
                ebooks: [
                    {
                        id: 1,
                        title: 'Digital Literature Collection',
                        format: 'EPUB',
                        size: '2.4 GB',
                        downloads: 1234
                    },
                    {
                        id: 2,
                        title: 'Academic Textbooks',
                        format: 'PDF',
                        size: '5.1 GB',
                        downloads: 892
                    },
                    {
                        id: 3,
                        title: 'Reference Materials',
                        format: 'EPUB/PDF',
                        size: '1.8 GB',
                        downloads: 756
                    }
                ],
                papers: [
                    {
                        id: 1,
                        title: 'Scientific Journals 2024',
                        format: 'PDF',
                        size: '3.2 GB',
                        downloads: 645
                    },
                    {
                        id: 2,
                        title: 'Historical Archives',
                        format: 'PDF',
                        size: '4.5 GB',
                        downloads: 523
                    },
                    {
                        id: 3,
                        title: 'Case Studies Collection',
                        format: 'PDF',
                        size: '1.9 GB',
                        downloads: 412
                    }
                ],
                courses: [
                    {
                        id: 1,
                        title: 'Programming Fundamentals',
                        format: 'Video',
                        size: '8.7 GB',
                        downloads: 1567
                    },
                    {
                        id: 2,
                        title: 'Data Science Bootcamp',
                        format: 'Video',
                        size: '12.3 GB',
                        downloads: 1245
                    },
                    {
                        id: 3,
                        title: 'Creative Writing Workshop',
                        format: 'Video',
                        size: '6.4 GB',
                        downloads: 989
                    }
                ]
            };
            localStorage.setItem('digitalResources', JSON.stringify(defaultResources));
        }

        // Initialize users (patrons)
        if (!localStorage.getItem('users')) {
            const defaultUsers = [
                {
                    id: 1,
                    fullname: 'Admin User',
                    email: 'admin@library.com',
                    password: 'admin123',
                    role: 'admin',
                    status: 'active',
                    createdAt: Date.now() - 365 * 24 * 60 * 60 * 1000
                },
                {
                    id: 2,
                    fullname: 'John Librarian',
                    email: 'librarian@library.com',
                    password: 'lib123',
                    role: 'librarian',
                    status: 'active',
                    createdAt: Date.now() - 180 * 24 * 60 * 60 * 1000
                }
            ];
            localStorage.setItem('users', JSON.stringify(defaultUsers));
        }

        // Initialize settings
        if (!localStorage.getItem('settings')) {
            const defaultSettings = {
                libraryName: 'LibraryCloud',
                borrowingPeriod: 14,
                maxBooksPerPatron: 5,
                lateFeesPerDay: 0.50,
                emailNotifications: true,
                autoRenew: false,
                theme: 'light'
            };
            localStorage.setItem('settings', JSON.stringify(defaultSettings));
        }
    }

    // Get data from localStorage
    getBooks() {
        return JSON.parse(localStorage.getItem('books')) || [];
    }

    getActivities() {
        return JSON.parse(localStorage.getItem('activities')) || [];
    }

    getDigitalResources() {
        return JSON.parse(localStorage.getItem('digitalResources')) || { ebooks: [], papers: [], courses: [] };
    }

    getUsers() {
        return JSON.parse(localStorage.getItem('users')) || [];
    }

    getSettings() {
        return JSON.parse(localStorage.getItem('settings')) || {};
    }

    // Save data to localStorage
    saveBooks(books) {
        localStorage.setItem('books', JSON.stringify(books));
    }

    saveActivities(activities) {
        localStorage.setItem('activities', JSON.stringify(activities));
    }

    saveUsers(users) {
        localStorage.setItem('users', JSON.stringify(users));
    }

    saveSettings(settings) {
        localStorage.setItem('settings', JSON.stringify(settings));
    }

    // Initialize event listeners
    initializeEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateToPage(item.dataset.page);
                // Close mobile menu after navigation
                this.closeMobileMenu();
            });
        });

        // Hamburger menu
        const hamburgerMenu = document.getElementById('hamburger-menu');
        if (hamburgerMenu) {
            hamburgerMenu.addEventListener('click', () => this.toggleMobileMenu());
        }

        // Mobile overlay
        const mobileOverlay = document.getElementById('mobile-overlay');
        if (mobileOverlay) {
            mobileOverlay.addEventListener('click', () => this.closeMobileMenu());
        }

        // Add book button
        document.getElementById('add-book-btn').addEventListener('click', () => {
            this.openAddBookModal();
        });

        // Modal close buttons
        document.getElementById('close-modal').addEventListener('click', () => {
            this.closeAddBookModal();
        });

        document.getElementById('cancel-btn').addEventListener('click', () => {
            this.closeAddBookModal();
        });

        // Add book form submission
        document.getElementById('add-book-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addBook();
        });

        // Search functionality
        document.getElementById('catalog-search').addEventListener('input', (e) => {
            this.searchBooks(e.target.value);
        });

        // Close modal when clicking outside
        document.getElementById('add-book-modal').addEventListener('click', (e) => {
            if (e.target.id === 'add-book-modal') {
                this.closeAddBookModal();
            }
        });

        // Logout button
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.logout());
        }

        // Settings form
        const settingsForm = document.getElementById('settings-form');
        if (settingsForm) {
            settingsForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveSettingsData();
            });
        }

        // Add user button
        const addUserBtn = document.getElementById('add-user-btn');
        if (addUserBtn) {
            addUserBtn.addEventListener('click', () => this.openAddUserModal());
        }

        // User modal close
        const closeUserModal = document.getElementById('close-user-modal');
        if (closeUserModal) {
            closeUserModal.addEventListener('click', () => this.closeAddUserModal());
        }

        const cancelUserBtn = document.getElementById('cancel-user-btn');
        if (cancelUserBtn) {
            cancelUserBtn.addEventListener('click', () => this.closeAddUserModal());
        }

        // Add user form
        const addUserForm = document.getElementById('add-user-form');
        if (addUserForm) {
            addUserForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addUser();
            });
        }

        // User modal click outside
        const userModal = document.getElementById('add-user-modal');
        if (userModal) {
            userModal.addEventListener('click', (e) => {
                if (e.target.id === 'add-user-modal') {
                    this.closeAddUserModal();
                }
            });
        }
    }

    // Navigation
    navigateToPage(pageName) {
        // Update active nav item
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-page="${pageName}"]`).classList.add('active');

        // Show corresponding page
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        document.getElementById(`${pageName}-page`).classList.add('active');
    }

    // Dashboard rendering
    renderDashboard() {
        const books = this.getBooks();
        const activities = this.getActivities();
        const resources = this.getDigitalResources();

        // Calculate statistics
        const totalBooks = books.reduce((sum, book) => sum + book.total, 0);
        const availableBooks = books.reduce((sum, book) => sum + book.available, 0);
        const borrowedBooks = totalBooks - availableBooks;
        const overdueBooks = activities.filter(a => a.action === 'overdue').length;
        const totalDigitalResources = resources.ebooks.length + resources.papers.length + resources.courses.length;

        // Get active patrons count dynamically
        const users = this.getUsers();
        const activePatrons = users.filter(u => u.status === 'active' && u.role === 'patron').length;

        // Update statistics
        document.getElementById('total-books').textContent = totalBooks.toLocaleString();
        document.getElementById('available-books').textContent = availableBooks.toLocaleString();
        document.getElementById('borrowed-books').textContent = borrowedBooks.toLocaleString();
        document.getElementById('active-patrons').textContent = activePatrons.toLocaleString();
        document.getElementById('digital-resources-count').textContent = totalDigitalResources;
        document.getElementById('overdue-count').textContent = overdueBooks;

        // Render recent activities
        this.renderActivities();
    }

    renderActivities() {
        const activities = this.getActivities();
        const activityList = document.getElementById('recent-activity');
        
        activityList.innerHTML = activities.map(activity => {
            const badgeClass = `badge-${activity.action.replace(' ', '-')}`;
            return `
                <div class="activity-item">
                    <div class="activity-info">
                        <div class="activity-title">${activity.bookTitle}</div>
                        <div class="activity-details">${activity.patron} • ${activity.action}</div>
                    </div>
                    <div class="activity-meta">
                        <span class="activity-time">${activity.time}</span>
                        <span class="activity-badge ${badgeClass}">${activity.action}</span>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Catalog rendering
    renderCatalog() {
        const books = this.getBooks();
        this.displayBooks(books);
    }

    displayBooks(books) {
        const catalogGrid = document.getElementById('catalog-grid');
        
        if (books.length === 0) {
            catalogGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #6b7280;">No books found</p>';
            return;
        }

        catalogGrid.innerHTML = books.map(book => {
            const statusClass = `status-${book.status.toLowerCase().replace(' ', '-')}`;
            const isAvailable = book.available > 0;
            
            return `
                <div class="book-card" data-book-id="${book.id}">
                    <div class="book-header">
                        <div class="book-icon">📖</div>
                        <div class="book-info">
                            <div class="book-title">${book.title}</div>
                            <div class="book-author">${book.author}</div>
                            <div class="book-isbn">ISBN: ${book.isbn}</div>
                            <div class="book-category">Category: ${book.category}</div>
                        </div>
                    </div>
                    <span class="book-status ${statusClass}">${book.status}</span>
                    <div class="book-availability">${book.available} of ${book.total} available</div>
                    <div class="book-actions">
                        ${isAvailable ? 
                            `<button class="btn btn-borrow" onclick="librarySystem.borrowBook(${book.id})">Borrow</button>` :
                            `<button class="btn btn-return" onclick="librarySystem.returnBook(${book.id})">Return</button>`
                        }
                        <button class="btn btn-delete" onclick="librarySystem.deleteBook(${book.id})">Delete</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Search books
    searchBooks(query) {
        const books = this.getBooks();
        const filteredBooks = books.filter(book => {
            const searchText = query.toLowerCase();
            return book.title.toLowerCase().includes(searchText) ||
                   book.author.toLowerCase().includes(searchText) ||
                   book.isbn.toLowerCase().includes(searchText);
        });
        this.displayBooks(filteredBooks);
    }

    // Modal operations
    openAddBookModal() {
        document.getElementById('add-book-modal').classList.add('active');
    }

    closeAddBookModal() {
        document.getElementById('add-book-modal').classList.remove('active');
        document.getElementById('add-book-form').reset();
    }

    // Add new book
    addBook() {
        const books = this.getBooks();
        
        const newBook = {
            id: books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1,
            title: document.getElementById('book-title').value,
            author: document.getElementById('book-author').value,
            isbn: document.getElementById('book-isbn').value,
            category: document.getElementById('book-category').value,
            total: parseInt(document.getElementById('book-total').value),
            available: parseInt(document.getElementById('book-available').value),
            status: parseInt(document.getElementById('book-available').value) > 0 ? 'Available' : 'Borrowed'
        };

        books.push(newBook);
        this.saveBooks(books);
        
        // Add activity
        this.addActivity(newBook.title, 'System', 'added', 'Just now');
        
        this.closeAddBookModal();
        this.renderCatalog();
        this.renderDashboard();
        
        alert('Book added successfully!');
    }

    // Borrow book
    borrowBook(bookId) {
        const books = this.getBooks();
        const book = books.find(b => b.id === bookId);
        
        if (book && book.available > 0) {
            book.available--;
            book.status = book.available > 0 ? 'Available' : 'Borrowed';
            this.saveBooks(books);
            
            // Add activity with current user
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            const userName = currentUser ? currentUser.fullname : 'Guest User';
            this.addActivity(book.title, userName, 'borrowed', 'Just now');
            
            this.renderCatalog();
            this.renderDashboard();
            
            alert(`You have borrowed "${book.title}"`);
        }
    }

    // Return book
    returnBook(bookId) {
        const books = this.getBooks();
        const book = books.find(b => b.id === bookId);
        
        if (book && book.available < book.total) {
            book.available++;
            book.status = 'Available';
            this.saveBooks(books);
            
            // Add activity with current user
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            const userName = currentUser ? currentUser.fullname : 'Guest User';
            this.addActivity(book.title, userName, 'returned', 'Just now');
            
            this.renderCatalog();
            this.renderDashboard();
            
            alert(`You have returned "${book.title}"`);
        }
    }

    // Delete book
    deleteBook(bookId) {
        if (confirm('Are you sure you want to delete this book?')) {
            let books = this.getBooks();
            books = books.filter(b => b.id !== bookId);
            this.saveBooks(books);
            
            this.renderCatalog();
            this.renderDashboard();
            
            alert('Book deleted successfully!');
        }
    }

    // Add activity
    addActivity(bookTitle, patron, action, time) {
        const activities = this.getActivities();
        
        const newActivity = {
            id: activities.length > 0 ? Math.max(...activities.map(a => a.id)) + 1 : 1,
            bookTitle,
            patron,
            action,
            time,
            timestamp: Date.now()
        };
        
        activities.unshift(newActivity);
        
        // Keep only last 10 activities
        if (activities.length > 10) {
            activities.pop();
        }
        
        this.saveActivities(activities);
    }

    // Digital Resources rendering
    renderDigitalResources() {
        const resources = this.getDigitalResources();
        
        // Update counts
        document.getElementById('ebooks-count').textContent = resources.ebooks.length;
        document.getElementById('papers-count').textContent = resources.papers.length;
        document.getElementById('courses-count').textContent = resources.courses.length;
        
        // Render e-books
        const ebooksList = document.getElementById('ebooks-list');
        ebooksList.innerHTML = resources.ebooks.map(ebook => `
            <div class="download-item">
                <div class="download-info">
                    <h4>${ebook.title}</h4>
                    <div class="download-meta">
                        <span>${ebook.format}</span>
                        <span>•</span>
                        <span>${ebook.size}</span>
                        <span>•</span>
                        <span>⬇️ ${ebook.downloads.toLocaleString()}</span>
                    </div>
                </div>
                <div class="download-icon">🔗</div>
            </div>
        `).join('');
        
        // Render research papers
        const papersList = document.getElementById('papers-list');
        papersList.innerHTML = resources.papers.map(paper => `
            <div class="download-item">
                <div class="download-info">
                    <h4>${paper.title}</h4>
                    <div class="download-meta">
                        <span>${paper.format}</span>
                        <span>•</span>
                        <span>${paper.size}</span>
                        <span>•</span>
                        <span>⬇️ ${paper.downloads.toLocaleString()}</span>
                    </div>
                </div>
                <div class="download-icon">🔗</div>
            </div>
        `).join('');
        
        // Render online courses
        const coursesList = document.getElementById('courses-list');
        coursesList.innerHTML = resources.courses.map(course => `
            <div class="download-item">
                <div class="download-info">
                    <h4>${course.title}</h4>
                    <div class="download-meta">
                        <span>${course.format}</span>
                        <span>•</span>
                        <span>${course.size}</span>
                        <span>•</span>
                        <span>⬇️ ${course.downloads.toLocaleString()}</span>
                    </div>
                </div>
                <div class="download-icon">🔗</div>
            </div>
        `).join('');
    }

    // User Management rendering
    renderUserManagement() {
        const users = this.getUsers();
        const usersList = document.getElementById('users-list');
        
        if (!usersList) return;

        if (users.length === 0) {
            usersList.innerHTML = '<p style="text-align: center; color: #6b7280;">No users found</p>';
            return;
        }

        usersList.innerHTML = users.map(user => {
            const statusClass = user.status === 'active' ? 'status-active' : 'status-inactive';
            const roleColor = user.role === 'admin' ? '#ef4444' : user.role === 'librarian' ? '#3b82f6' : '#10b981';
            
            return `
                <div class="user-card">
                    <div class="user-avatar">${user.fullname.charAt(0).toUpperCase()}</div>
                    <div class="user-details">
                        <div class="user-name">${user.fullname}</div>
                        <div class="user-email">${user.email}</div>
                        <div class="user-meta">
                            <span class="user-role" style="background: ${roleColor}20; color: ${roleColor};">${user.role}</span>
                            <span class="user-status ${statusClass}">${user.status}</span>
                        </div>
                    </div>
                    <div class="user-actions">
                        <button class="btn-icon" onclick="librarySystem.toggleUserStatus(${user.id})" title="Toggle Status">🔄</button>
                        <button class="btn-icon" onclick="librarySystem.deleteUser(${user.id})" title="Delete User">🗑️</button>
                    </div>
                </div>
            `;
        }).join('');

        // Update user stats
        const totalUsers = users.length;
        const activeUsers = users.filter(u => u.status === 'active').length;
        const adminCount = users.filter(u => u.role === 'admin').length;
        const librarianCount = users.filter(u => u.role === 'librarian').length;
        const patronCount = users.filter(u => u.role === 'patron').length;

        document.getElementById('total-users').textContent = totalUsers;
        document.getElementById('active-users').textContent = activeUsers;
        document.getElementById('admin-count').textContent = adminCount;
        document.getElementById('librarian-count').textContent = librarianCount;
        document.getElementById('patron-count').textContent = patronCount;
    }

    // Settings rendering
    renderSettings() {
        const settings = this.getSettings();
        const settingsForm = document.getElementById('settings-form');
        
        if (!settingsForm) return;

        document.getElementById('library-name').value = settings.libraryName || 'LibraryCloud';
        document.getElementById('borrowing-period').value = settings.borrowingPeriod || 14;
        document.getElementById('max-books').value = settings.maxBooksPerPatron || 5;
        document.getElementById('late-fees').value = settings.lateFeesPerDay || 0.50;
        document.getElementById('email-notifications').checked = settings.emailNotifications !== false;
        document.getElementById('auto-renew').checked = settings.autoRenew === true;
        document.getElementById('theme').value = settings.theme || 'light';
    }

    // User Management functions
    openAddUserModal() {
        document.getElementById('add-user-modal').classList.add('active');
    }

    closeAddUserModal() {
        document.getElementById('add-user-modal').classList.remove('active');
        document.getElementById('add-user-form').reset();
    }

    addUser() {
        const users = this.getUsers();
        
        const newUser = {
            id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
            fullname: document.getElementById('user-fullname').value,
            email: document.getElementById('user-email').value,
            password: document.getElementById('user-password').value,
            role: document.getElementById('user-role').value,
            status: 'active',
            createdAt: Date.now()
        };

        // Check if email already exists
        if (users.find(u => u.email === newUser.email)) {
            alert('Email already exists!');
            return;
        }

        users.push(newUser);
        this.saveUsers(users);
        
        this.closeAddUserModal();
        this.renderUserManagement();
        this.renderDashboard();
        
        alert('User added successfully!');
    }

    toggleUserStatus(userId) {
        const users = this.getUsers();
        const user = users.find(u => u.id === userId);
        
        if (user) {
            user.status = user.status === 'active' ? 'inactive' : 'active';
            this.saveUsers(users);
            this.renderUserManagement();
            this.renderDashboard();
        }
    }

    deleteUser(userId) {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        
        if (currentUser.userId === userId) {
            alert('You cannot delete your own account!');
            return;
        }

        if (confirm('Are you sure you want to delete this user?')) {
            let users = this.getUsers();
            users = users.filter(u => u.id !== userId);
            this.saveUsers(users);
            
            this.renderUserManagement();
            this.renderDashboard();
            
            alert('User deleted successfully!');
        }
    }

    // Settings functions
    saveSettingsData() {
        const settings = {
            libraryName: document.getElementById('library-name').value,
            borrowingPeriod: parseInt(document.getElementById('borrowing-period').value),
            maxBooksPerPatron: parseInt(document.getElementById('max-books').value),
            lateFeesPerDay: parseFloat(document.getElementById('late-fees').value),
            emailNotifications: document.getElementById('email-notifications').checked,
            autoRenew: document.getElementById('auto-renew').checked,
            theme: document.getElementById('theme').value
        };

        this.saveSettings(settings);
        alert('Settings saved successfully!');
        
        // Update library name in sidebar
        document.querySelector('.logo-title').textContent = settings.libraryName;
    }

    // Logout function
    logout() {
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('currentUser');
            window.location.href = 'login.html';
        }
    }

    // Mobile menu functions
    toggleMobileMenu() {
        const sidebar = document.getElementById('sidebar');
        const hamburger = document.getElementById('hamburger-menu');
        const overlay = document.getElementById('mobile-overlay');
        
        sidebar.classList.toggle('active');
        hamburger.classList.toggle('active');
        overlay.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (sidebar.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    closeMobileMenu() {
        const sidebar = document.getElementById('sidebar');
        const hamburger = document.getElementById('hamburger-menu');
        const overlay = document.getElementById('mobile-overlay');
        
        if (sidebar && sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
            hamburger.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
}

// Initialize the library system when DOM is loaded
let librarySystem;
document.addEventListener('DOMContentLoaded', () => {
    librarySystem = new LibrarySystem();
});
