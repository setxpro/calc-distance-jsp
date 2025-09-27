package calcdistance.location.dao;

import java.util.ArrayList;
import java.util.List;

import calcdistance.location.entity.Location;

public class LocationDao {
	
	
	public List<Location> findAllLocations() {
		List<Location> locations = new ArrayList<>();
		
		locations.add(new Location("Park Shopping", -22.92779891135579, -43.57409480449139));
		locations.add(new Location("Office & Mall", -22.91736171354043, -43.55103514682056));
		locations.add(new Location("Recreio Shopping", -23.021789469294994, -43.48834494681672));
		locations.add(new Location("BarraShopping", -22.997480508963204, -43.35810534681749));
		locations.add(new Location("VillageMall", -22.999172633504475, -43.35157038802331));
		locations.add(new Location("West Shopping", -22.884276007181324, -43.55760590449312));
		locations.add(new Location("Downtown", -23.003430114074458, -43.317234804488564));
		
		return locations;
	}
	
	public List<Location> findNearLocation(double lat, double lon) {
		return new ArrayList<Location>();
	}
}
