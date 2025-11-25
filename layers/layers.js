ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([-8263230.322963, 498904.662904, -8233263.022580, 529765.398330]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Procesos_1 = new ol.format.GeoJSON();
var features_Procesos_1 = format_Procesos_1.readFeatures(json_Procesos_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Procesos_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Procesos_1.addFeatures(features_Procesos_1);
var lyr_Procesos_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Procesos_1, 
                style: style_Procesos_1,
                popuplayertitle: 'Procesos',
                interactive: true,
                title: '<img src="styles/legend/Procesos_1.png" /> Procesos'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Procesos_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Procesos_1];
lyr_Procesos_1.set('fieldAliases', {'Proceso': 'Proceso', 'Fecha de Cierre': 'Fecha Cierre', 'Ubicacion': 'Ubicacion', 'Indicador': 'Indicador', 'Coordenada Y': 'Norte', 'Coordenada X': 'Este', });
lyr_Procesos_1.set('fieldImages', {'Proceso': 'TextEdit', 'Fecha de Cierre': 'TextEdit', 'Ubicacion': 'TextEdit', 'Indicador': 'TextEdit', 'Coordenada Y': 'TextEdit', 'Coordenada X': 'TextEdit', });
lyr_Procesos_1.set('fieldLabels', {'Proceso': 'no label', 'Fecha de Cierre': 'no label', 'Ubicacion': 'no label', 'Indicador': 'no label', 'Coordenada Y': 'hidden field', 'Coordenada X': 'hidden field', });
lyr_Procesos_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});