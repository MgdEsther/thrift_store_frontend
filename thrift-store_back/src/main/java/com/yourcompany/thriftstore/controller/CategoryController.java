package com.yourcompany.thriftstore.controller;

import com.yourcompany.thriftstore.model.entity.Category;
import com.yourcompany.thriftstore.repository.CategoryRepository;
import com.yourcompany.thriftstore.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ProductRepository productRepository;

    @GetMapping
    public ResponseEntity<List<CategoryWithCount>> getAllCategories() {
        List<Category> categories = categoryRepository.findAll();
        List<CategoryWithCount> result = categories.stream().map(cat -> {
            long count = productRepository.findByCategoryIgnoreCase(cat.getName(), Pageable.unpaged()).getTotalElements();
            return new CategoryWithCount(cat.getId(), cat.getName(), cat.getDescription(), count);
        }).collect(Collectors.toList());
        return ResponseEntity.ok(result);
    }

    @PostMapping
    public ResponseEntity<Category> createCategory(@RequestBody Category category) {
        return ResponseEntity.ok(categoryRepository.save(category));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCategory(@PathVariable String id) {
        categoryRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    public static class CategoryWithCount {
        private String id;
        private String name;
        private String description;
        private long count;

        public CategoryWithCount(String id, String name, String description, long count) {
            this.id = id;
            this.name = name;
            this.description = description;
            this.count = count;
        }

        public String getId() { return id; }
        public String getName() { return name; }
        public String getDescription() { return description; }
        public long getCount() { return count; }
    }
}
