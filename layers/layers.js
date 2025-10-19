var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_CRM_1 = new ol.format.GeoJSON();
var features_CRM_1 = format_CRM_1.readFeatures(json_CRM_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CRM_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CRM_1.addFeatures(features_CRM_1);
var lyr_CRM_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CRM_1, 
                style: style_CRM_1,
                popuplayertitle: 'CRM',
                interactive: true,
                title: '<img src="styles/legend/CRM_1.png" /> CRM'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_CRM_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_CRM_1];
lyr_CRM_1.set('fieldAliases', {'crm': 'crm', 'paksi x': 'paksi x', 'paksi y': 'paksi y', 'ketinggian': 'ketinggian', });
lyr_CRM_1.set('fieldImages', {'crm': 'Range', 'paksi x': 'TextEdit', 'paksi y': 'TextEdit', 'ketinggian': 'TextEdit', });
lyr_CRM_1.set('fieldLabels', {'crm': 'header label - always visible', 'paksi x': 'header label - always visible', 'paksi y': 'header label - always visible', 'ketinggian': 'header label - always visible', });
lyr_CRM_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});