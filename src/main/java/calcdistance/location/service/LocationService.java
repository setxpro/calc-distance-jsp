package calcdistance.location.service;

import java.util.ArrayList;
import java.util.List;

import calcdistance.location.dao.LocationDao;
import calcdistance.location.entity.Location;
import calcdistance.service.GpsDistanceService;

public class LocationService {
	
	private final LocationDao locationDao;
	
	public LocationService(LocationDao locationDao) {
		this.locationDao = locationDao;
	}
	
	public List<Location> getAllLocations() {
		return locationDao.findAllLocations();
	}
	
	public List<Location> findNearLocation(double lat, double lon) {
		List<Location> result = getAllLocations();
		List<Location> near =  new ArrayList<>();
		double limt = 10.0;
		
		for (Location location : result) {
			double distance = GpsDistanceService.calcDistance(lat, lon, location.getLat(), location.getLon());
			
			if (distance <= limt) {
				near.add(location);
			}
		}
		return near;
	}

}
