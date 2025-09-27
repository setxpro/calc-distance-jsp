<%@page import="calcdistance.location.dao.LocationDao"%>
<%@page import="java.util.ArrayList"%>
<%@page import="calcdistance.location.service.LocationService"%>
<%@page import="calcdistance.location.entity.Location"%>
<%@page import="java.util.List"%>
<%@ page language="java" contentType="application/json; charset=UTF-8" pageEncoding="UTF-8"%>
<%
  request.setCharacterEncoding("UTF-8");
  String lat = request.getParameter("lat");
  String lon = request.getParameter("lon");

 
  LocationDao dao = new LocationDao();
  LocationService service = new LocationService(dao);
  
  List<Location> listLocations = service.findNearLocation(Double.parseDouble(lat), Double.parseDouble(lon));
  
  // monta JSON (somente JSON! sem println solto)
  StringBuilder sb = new StringBuilder(256);
  sb.append("{\"ok\":true,");
  sb.append("\"lat\":").append(lat).append(",");
  sb.append("\"lon\":").append(lon).append(",");
  sb.append("\"count\":").append(listLocations.size()).append(",");
  sb.append("\"items\":[");
  for (int i = 0; i < listLocations.size(); i++) {
      Location loc = listLocations.get(i);
      sb.append("{")
        .append("\"name\":\"").append(loc.getName().replace("\"","\\\"")).append("\",")
        .append("\"lat\":").append(loc.getLat()).append(",")
        .append("\"lon\":").append(loc.getLon())
        .append("}");
      if (i < listLocations.size() - 1) sb.append(",");
  }
  sb.append("]}");

  out.print(sb.toString());
%>
