var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_120_1 = new ol.format.GeoJSON();
var features_120_1 = format_120_1.readFeatures(json_120_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_120_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_120_1.addFeatures(features_120_1);
var lyr_120_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_120_1, 
                style: style_120_1,
                popuplayertitle: '水源120公尺範圍',
                interactive: true,
                title: '<img src="styles/legend/120_1.png" /> 水源120公尺範圍'
            });
var format__2 = new ol.format.GeoJSON();
var features__2 = format__2.readFeatures(json__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__2.addFeatures(features__2);
var lyr__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__2, 
                style: style__2,
                popuplayertitle: '在水源範圍內工廠',
                interactive: true,
                title: '<img src="styles/legend/_2.png" /> 在水源範圍內工廠'
            });
var format__3 = new ol.format.GeoJSON();
var features__3 = format__3.readFeatures(json__3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3.addFeatures(features__3);
var lyr__3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__3, 
                style: style__3,
                popuplayertitle: '待增水源工廠',
                interactive: true,
                title: '<img src="styles/legend/_3.png" /> 待增水源工廠'
            });
var format__4 = new ol.format.GeoJSON();
var features__4 = format__4.readFeatures(json__4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__4.addFeatures(features__4);
cluster__4 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource__4
});
var lyr__4 = new ol.layer.Vector({
                declutter: false,
                source:cluster__4, 
                style: style__4,
                popuplayertitle: '待增水源工廠(點群)',
                interactive: true,
                title: '待增水源工廠(點群)'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_120_1.setVisible(true);lyr__2.setVisible(true);lyr__3.setVisible(true);lyr__4.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_120_1,lyr__2,lyr__3,lyr__4];
lyr_120_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', '____________': '____________', '______': '______', '__________________': '__________________', '_______________': '_______________', '_____________________': '_____________________', 'layer': 'layer', 'path': 'path', });
lyr__2.set('fieldAliases', {'fid': 'fid', 'Twd97y': 'Twd97y', '最新核': '最新核', 'Twd97x': 'Twd97x', '工廠名': '工廠名', '工廠地': '工廠地', '工廠登': '工廠登', '工廠_1': '工廠_1', '建蔽率': '建蔽率', '土地使': '土地使', '動力總': '動力總', '廠地面': '廠地面', '工業用': '工業用', '廠房面': '廠房面', '電熱總': '電熱總', '其他建': '其他建', '土地用': '土地用', '主要機': '主要機', '產品類': '產品類', '產業類': '產業類', '主要產': '主要產', });
lyr__3.set('fieldAliases', {'fid': 'fid', 'Twd97y': 'Twd97y', '最新核': '最新核', 'Twd97x': 'Twd97x', '工廠名': '工廠名', '工廠地': '工廠地', '工廠登': '工廠登', '工廠_1': '工廠_1', '建蔽率': '建蔽率', '土地使': '土地使', '動力總': '動力總', '廠地面': '廠地面', '工業用': '工業用', '廠房面': '廠房面', '電熱總': '電熱總', '其他建': '其他建', '土地用': '土地用', '主要機': '主要機', '產品類': '產品類', '產業類': '產業類', '主要產': '主要產', });
lyr__4.set('fieldAliases', {'fid': 'fid', 'Twd97y': 'Twd97y', '最新核': '最新核', 'Twd97x': 'Twd97x', '工廠名': '工廠名', '工廠地': '工廠地', '工廠登': '工廠登', '工廠_1': '工廠_1', '建蔽率': '建蔽率', '土地使': '土地使', '動力總': '動力總', '廠地面': '廠地面', '工業用': '工業用', '廠房面': '廠房面', '電熱總': '電熱總', '其他建': '其他建', '土地用': '土地用', '主要機': '主要機', '產品類': '產品類', '產業類': '產業類', '主要產': '主要產', });
lyr_120_1.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', '____________': 'TextEdit', '______': 'TextEdit', '__________________': 'TextEdit', '_______________': 'TextEdit', '_____________________': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr__2.set('fieldImages', {'fid': 'TextEdit', 'Twd97y': 'TextEdit', '最新核': 'TextEdit', 'Twd97x': 'TextEdit', '工廠名': 'TextEdit', '工廠地': 'TextEdit', '工廠登': 'TextEdit', '工廠_1': 'TextEdit', '建蔽率': 'TextEdit', '土地使': 'TextEdit', '動力總': 'TextEdit', '廠地面': 'TextEdit', '工業用': 'TextEdit', '廠房面': 'TextEdit', '電熱總': 'TextEdit', '其他建': 'TextEdit', '土地用': 'TextEdit', '主要機': 'TextEdit', '產品類': 'TextEdit', '產業類': 'TextEdit', '主要產': 'TextEdit', });
lyr__3.set('fieldImages', {'fid': 'TextEdit', 'Twd97y': 'TextEdit', '最新核': 'TextEdit', 'Twd97x': 'TextEdit', '工廠名': 'TextEdit', '工廠地': 'TextEdit', '工廠登': 'TextEdit', '工廠_1': 'TextEdit', '建蔽率': 'TextEdit', '土地使': 'TextEdit', '動力總': 'TextEdit', '廠地面': 'TextEdit', '工業用': 'TextEdit', '廠房面': 'TextEdit', '電熱總': 'TextEdit', '其他建': 'TextEdit', '土地用': 'TextEdit', '主要機': 'TextEdit', '產品類': 'TextEdit', '產業類': 'TextEdit', '主要產': 'TextEdit', });
lyr__4.set('fieldImages', {'fid': 'TextEdit', 'Twd97y': 'TextEdit', '最新核': 'TextEdit', 'Twd97x': 'TextEdit', '工廠名': 'TextEdit', '工廠地': 'TextEdit', '工廠登': 'TextEdit', '工廠_1': 'TextEdit', '建蔽率': 'TextEdit', '土地使': 'TextEdit', '動力總': 'TextEdit', '廠地面': 'TextEdit', '工業用': 'TextEdit', '廠房面': 'TextEdit', '電熱總': 'TextEdit', '其他建': 'TextEdit', '土地用': 'TextEdit', '主要機': 'TextEdit', '產品類': 'TextEdit', '產業類': 'TextEdit', '主要產': 'TextEdit', });
lyr_120_1.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', '____________': 'no label', '______': 'no label', '__________________': 'no label', '_______________': 'no label', '_____________________': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr__2.set('fieldLabels', {'fid': 'no label', 'Twd97y': 'no label', '最新核': 'no label', 'Twd97x': 'no label', '工廠名': 'no label', '工廠地': 'no label', '工廠登': 'no label', '工廠_1': 'no label', '建蔽率': 'no label', '土地使': 'no label', '動力總': 'no label', '廠地面': 'no label', '工業用': 'no label', '廠房面': 'no label', '電熱總': 'no label', '其他建': 'no label', '土地用': 'no label', '主要機': 'no label', '產品類': 'no label', '產業類': 'no label', '主要產': 'no label', });
lyr__3.set('fieldLabels', {'fid': 'no label', 'Twd97y': 'no label', '最新核': 'no label', 'Twd97x': 'no label', '工廠名': 'no label', '工廠地': 'no label', '工廠登': 'no label', '工廠_1': 'no label', '建蔽率': 'no label', '土地使': 'no label', '動力總': 'no label', '廠地面': 'no label', '工業用': 'no label', '廠房面': 'no label', '電熱總': 'no label', '其他建': 'no label', '土地用': 'no label', '主要機': 'no label', '產品類': 'no label', '產業類': 'no label', '主要產': 'no label', });
lyr__4.set('fieldLabels', {'fid': 'no label', 'Twd97y': 'no label', '最新核': 'no label', 'Twd97x': 'no label', '工廠名': 'no label', '工廠地': 'no label', '工廠登': 'no label', '工廠_1': 'no label', '建蔽率': 'no label', '土地使': 'no label', '動力總': 'no label', '廠地面': 'no label', '工業用': 'no label', '廠房面': 'no label', '電熱總': 'no label', '其他建': 'no label', '土地用': 'no label', '主要機': 'no label', '產品類': 'no label', '產業類': 'no label', '主要產': 'no label', });
lyr__4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});