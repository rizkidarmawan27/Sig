var wms_layers = [];

        var lyr_default2_0 = new ol.layer.Tile({
            'title': 'default2_0',
            'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });var format_LapakGIS_Batas_Kabupaten_2023_1 = new ol.format.GeoJSON();
var features_LapakGIS_Batas_Kabupaten_2023_1 = format_LapakGIS_Batas_Kabupaten_2023_1.readFeatures(json_LapakGIS_Batas_Kabupaten_2023_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LapakGIS_Batas_Kabupaten_2023_1 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_LapakGIS_Batas_Kabupaten_2023_1.addFeatures(features_LapakGIS_Batas_Kabupaten_2023_1);var lyr_LapakGIS_Batas_Kabupaten_2023_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_LapakGIS_Batas_Kabupaten_2023_1, 
                style: style_LapakGIS_Batas_Kabupaten_2023_1,
    title: 'LapakGIS_Batas_Kabupaten_2023<br />\
    <img src="styles/legend/LapakGIS_Batas_Kabupaten_2023_1_0.png" />  rendah 0 - 12810 <br />\
    <img src="styles/legend/LapakGIS_Batas_Kabupaten_2023_1_1.png" />  sedang 12810 - 25621 <br />\
    <img src="styles/legend/LapakGIS_Batas_Kabupaten_2023_1_2.png" />  tinggi 25621 - 30071 <br />'
        });

lyr_default2_0.setVisible(true);lyr_LapakGIS_Batas_Kabupaten_2023_1.setVisible(true);
var layersList = [lyr_default2_0,lyr_LapakGIS_Batas_Kabupaten_2023_1];
lyr_LapakGIS_Batas_Kabupaten_2023_1.set('fieldAliases', {'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'METADATA': 'METADATA', 'UPDATED': 'UPDATED', 'orig_ogc_fid': 'orig_ogc_fid', 'Book11_jumlah_industri_2023': 'Book11_jumlah_industri_2023', 'Book11_jumlah_tenaga_kerja_2023': 'Book11_jumlah_tenaga_kerja_2023', });
lyr_LapakGIS_Batas_Kabupaten_2023_1.set('fieldImages', {'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'METADATA': 'TextEdit', 'UPDATED': 'TextEdit', 'orig_ogc_fid': 'TextEdit', 'Book11_jumlah_industri_2023': 'TextEdit', 'Book11_jumlah_tenaga_kerja_2023': 'TextEdit', });
lyr_LapakGIS_Batas_Kabupaten_2023_1.set('fieldLabels', {'KDPKAB': 'no label', 'KDPPUM': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'METADATA': 'no label', 'UPDATED': 'no label', 'orig_ogc_fid': 'no label', 'Book11_jumlah_industri_2023': 'no label', 'Book11_jumlah_tenaga_kerja_2023': 'no label', });
lyr_LapakGIS_Batas_Kabupaten_2023_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});