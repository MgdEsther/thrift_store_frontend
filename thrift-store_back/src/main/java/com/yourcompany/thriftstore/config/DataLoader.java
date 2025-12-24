package com.yourcompany.thriftstore.config;

import com.yourcompany.thriftstore.model.entity.*;
import com.yourcompany.thriftstore.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;

@Component
public class DataLoader implements CommandLineRunner {
    private final LocationRepository locationRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;

    public DataLoader(LocationRepository locationRepository, UserRepository userRepository,
                     CategoryRepository categoryRepository, ProductRepository productRepository) {
        this.locationRepository = locationRepository;
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        seedLocations();
        seedAdminUser();
        seedCategories();
        seedProducts();
    }

    private void seedLocations() {
        if (locationRepository.count() > 0) return;

        System.out.println("Seeding Rwandan Location Data...");

        // --- PROVINCES ---
        Location kigali = createLocation("Kigali City", "KGL", LocationType.PROVINCE, null);
        createLocation("Northern Province", "NOR", LocationType.PROVINCE, null);
        createLocation("Southern Province", "SOU", LocationType.PROVINCE, null);
        createLocation("Eastern Province", "EAS", LocationType.PROVINCE, null);
        createLocation("Western Province", "WES", LocationType.PROVINCE, null);

        // --- DISTRICTS (Kigali) ---
        Location gasabo = createLocation("Gasabo", "GAS", LocationType.DISTRICT, kigali.getId());
        createLocation("Kicukiro", "KIC", LocationType.DISTRICT, kigali.getId());
        createLocation("Nyarugenge", "NYA", LocationType.DISTRICT, kigali.getId());

        // --- SECTORS (Gasabo) ---
        Location kacyiru = createLocation("Kacyiru", "KCY", LocationType.SECTOR, gasabo.getId());
        Location remera = createLocation("Remera", "REM", LocationType.SECTOR, gasabo.getId());
        createLocation("Kimironko", "KIM", LocationType.SECTOR, gasabo.getId());

        // --- CELLS (Kacyiru) ---
        Location kamatamu = createLocation("Kamatamu", "KMT", LocationType.CELL, kacyiru.getId());
        createLocation("Kibaza", "KBZ", LocationType.CELL, kacyiru.getId());

        // --- VILLAGES (Kamatamu) ---
        createLocation("Amahoro", "AMH", LocationType.VILLAGE, kamatamu.getId());
        createLocation("Ubumwe", "UBM", LocationType.VILLAGE, kamatamu.getId());
        createLocation("Ituze", "ITZ", LocationType.VILLAGE, kamatamu.getId());

        // --- CELLS (Remera) ---
        Location rukiri1 = createLocation("Rukiri I", "RK1", LocationType.CELL, remera.getId());
        createLocation("Rukiri II", "RK2", LocationType.CELL, remera.getId());

        // --- VILLAGES (Rukiri I) ---
        createLocation("Rebero", "RBR", LocationType.VILLAGE, rukiri1.getId());
        createLocation("Gikundiro", "GKD", LocationType.VILLAGE, rukiri1.getId());
        
        System.out.println("Location data seeded!");
    }

    private void seedAdminUser() {
        String adminEmail = "eschtasamba5@gmail.com";
        User admin = userRepository.findByEmail(adminEmail).orElse(new User());
        admin.setFirstName("Esther");
        admin.setLastName("Admin");
        admin.setEmail(adminEmail);
        admin.setPhone("0780000000");
        admin.setPassword("est123");
        admin.setRole(UserRole.ADMIN);
        admin.setEmailVerified(true);
        userRepository.save(admin);
        
        System.out.println("👑 Admin user ensured: " + adminEmail + " / est123");
    }

    private void seedCategories() {
        if (categoryRepository.count() > 0) return;

        categoryRepository.save(new Category("Clothing", "Second-hand clothing"));
        categoryRepository.save(new Category("Electronics", "Used electronics"));
        categoryRepository.save(new Category("Books", "Second-hand books"));
        categoryRepository.save(new Category("Shoes", "Used shoes"));
        categoryRepository.save(new Category("Furniture", "Second-hand furniture"));

        System.out.println("✅ Categories seeded!");
    }

    private void seedProducts() {
        if (productRepository.count() > 0) return;

        User admin = userRepository.findByEmail("eschtasamba5@gmail.com").orElse(null);
        if (admin == null) return;

        System.out.println("📦 Seeding initial products...");

        // Clothing
        saveProduct("Vintage Denim Jacket", "Classic blue denim jacket in excellent condition", 25000, "Clothing", admin.getId());
        saveProduct("Cotton Summer Dress", "Lightweight floral dress, perfect for summer", 15000, "Clothing", admin.getId());
        saveProduct("Leather Boots", "Durable brown leather boots, size 42", 45000, "Clothing", admin.getId());

        // Electronics
        saveProduct("Sony Headphones", "Noise-cancelling wireless headphones", 85000, "Electronics", admin.getId());
        saveProduct("Mechanical Keyboard", "RGB backlit mechanical keyboard with blue switches", 35000, "Electronics", admin.getId());

        // Books
        saveProduct("The Great Gatsby", "Classic novel by F. Scott Fitzgerald", 5000, "Books", admin.getId());
        saveProduct("Clean Code", "A Handbook of Agile Software Craftsmanship", 25000, "Books", admin.getId());
        saveProduct("Sapiens", "A Brief History of Humankind", 12000, "Books", admin.getId());

        // Shoes
        saveProduct("Nike Air Max", "Used but clean Nike sneakers, size 40", 55000, "Shoes", admin.getId());
        saveProduct("Formal Black Shoes", "Elegant leather shoes for formal occasions", 30000, "Shoes", admin.getId());

        // Furniture
        saveProduct("Wooden Coffee Table", "Handcrafted oak coffee table", 120000, "Furniture", admin.getId());

        System.out.println("✅ Products seeded!");
    }

    private void saveProduct(String name, String description, double price, String category, String userId) {
        Product p = new Product(name, description, BigDecimal.valueOf(price), category);
        p.setUserId(userId);
        productRepository.save(p);
    }

    private Location createLocation(String name, String code, LocationType type, String parentId) {
        Location loc = new Location();
        loc.setName(name);
        loc.setCode(code);
        loc.setType(type);
        loc.setParentId(parentId);
        return locationRepository.save(loc);
    }
}