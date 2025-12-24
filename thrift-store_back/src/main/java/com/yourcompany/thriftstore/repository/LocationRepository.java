package com.yourcompany.thriftstore.repository;

import com.yourcompany.thriftstore.model.entity.Location;
import com.yourcompany.thriftstore.model.entity.LocationType;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface LocationRepository extends MongoRepository<Location, String> {
    List<Location> findByType(LocationType type);
    List<Location> findByParentId(String parentId);
    Optional<Location> findByCode(String code);
    boolean existsByCode(String code);
    List<Location> findByNameContainingIgnoreCase(String name);
}