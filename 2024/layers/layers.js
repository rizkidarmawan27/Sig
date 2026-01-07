var wms_layers = [];

        var lyr_default2_0 = new ol.layer.Tile({
            'title': 'default2_0',
            'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });var format_LapakGIS_Batas_Kabupaten_2024_1 = new ol.format.GeoJSON();
var features_LapakGIS_Batas_Kabupaten_2024_1 = format_LapakGIS_Batas_Kabupaten_2024_1.readFeatures(json_LapakGIS_Batas_Kabupaten_2024_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LapakGIS_Batas_Kabupaten_2024_1 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_LapakGIS_Batas_Kabupaten_2024_1.addFeatures(features_LapakGIS_Batas_Kabupaten_2024_1);var lyr_LapakGIS_Batas_Kabupaten_2024_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_LapakGIS_Batas_Kabupaten_2024_1, 
                style: style_LapakGIS_Batas_Kabupaten_2024_1,
    title: 'LapakGIS_Batas_Kabupaten_2024<br />\
    <img src="styles/legend/LapakGIS_Batas_Kabupaten_2024_1_0.png" /> rendah 0 - 12810 <br />\
    <img src="styles/legend/LapakGIS_Batas_Kabupaten_2024_1_1.png" />  sedang 12810 - 25621 <br />\
    <img src="styles/legend/LapakGIS_Batas_Kabupaten_2024_1_2.png" />  tinggi 25621 - 38431 <br />'
        });

lyr_default2_0.setVisible(true);lyr_LapakGIS_Batas_Kabupaten_2024_1.setVisible(true);
var layersList = [lyr_default2_0,lyr_LapakGIS_Batas_Kabupaten_2024_1];
lyr_LapakGIS_Batas_Kabupaten_2024_1.set('fieldAliases', {'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'METADATA': 'METADATA', 'UPDATED': 'UPDATED', 'orig_ogc_fid': 'orig_ogc_fid', '2024_Jumlah_Industri': '2024_Jumlah_Industri', '2024_Jumlah_Tenaga_Kerja': '2024_Jumlah_Tenaga_Kerja', });
lyr_LapakGIS_Batas_Kabupaten_2024_1.set('fieldImages', {'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'METADATA': 'TextEdit', 'UPDATED': 'TextEdit', 'orig_ogc_fid': 'TextEdit', '2024_Jumlah_Industri': 'TextEdit', '2024_Jumlah_Tenaga_Kerja': 'TextEdit', });
lyr_LapakGIS_Batas_Kabupaten_2024_1.set('fieldLabels', {'KDPKAB': 'no label', 'KDPPUM': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'METADATA': 'no label', 'UPDATED': 'no label', 'orig_ogc_fid': 'no label', '2024_Jumlah_Industri': 'no label', '2024_Jumlah_Tenaga_Kerja': 'no label', });
lyr_LapakGIS_Batas_Kabupaten_2024_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});