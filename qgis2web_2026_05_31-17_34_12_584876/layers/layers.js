var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Section1_1 = new ol.format.GeoJSON();
var features_Section1_1 = format_Section1_1.readFeatures(json_Section1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Section1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Section1_1.addFeatures(features_Section1_1);
var lyr_Section1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Section1_1, 
                style: style_Section1_1,
                popuplayertitle: 'Section 1',
                interactive: true,
                title: '<img src="styles/legend/Section1_1.png" /> Section 1'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Section1_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Section1_1];
lyr_Section1_1.set('fieldAliases', {'Nom de Infrastructure Ponctuelle': 'Nom de Infrastructure Ponctuelle', 'Autre infrastructure (� pr�ciser)': 'Autre infrastructure (� pr�ciser)', 'Code de l\'infrastructure (s\'il en existe)': 'Code de l\'infrastructure (s\'il en existe)', 'Br�ve description de l\'infrastructure ponctuelle': 'Br�ve description de l\'infrastructure ponctuelle', 'Coordonn�es GPS': 'Coordonn�es GPS', '_Coordonn�es GPS_latitude': '_Coordonn�es GPS_latitude', '_Coordonn�es GPS_longitude': '_Coordonn�es GPS_longitude', '_Coordonn�es GPS_altitude': '_Coordonn�es GPS_altitude', '_Coordonn�es GPS_precision': '_Coordonn�es GPS_precision', 'Photo 1': 'Photo 1', 'Photo 2': 'Photo 2', 'Photo 3': 'Photo 3', 'Photo 4': 'Photo 4', 'L�infrastructure est-elle d�j� en exploitation': 'L�infrastructure est-elle d�j� en exploitation', 'Si oui, quelle est la date de la mise en exploitation de l\'infrastructure ponctuelle ?': 'Si oui, quelle est la date de la mise en exploitation de l\'infrastructure ponctuelle ?', 'L\'infrastructure ponctuelle est-elle toujours en exploitation ?': 'L\'infrastructure ponctuelle est-elle toujours en exploitation ?', 'Sinon depuis quand ?': 'Sinon depuis quand ?', '_index': '_index', '_parent_table_name': '_parent_table_name', '_parent_index': '_parent_index', '_submission__id': '_submission__id', '_submission__uuid': '_submission__uuid', '_submission__submission_time': '_submission__submission_time', '_submission__validation_status': '_submission__validation_status', '_submission__notes': '_submission__notes', '_submission__status': '_submission__status', '_submission__submitted_by': '_submission__submitted_by', '_submission___version__': '_submission___version__', '_submission__tags': '_submission__tags', '_submission_meta/rootUuid': '_submission_meta/rootUuid', });
lyr_Section1_1.set('fieldImages', {'Nom de Infrastructure Ponctuelle': 'TextEdit', 'Autre infrastructure (� pr�ciser)': 'TextEdit', 'Code de l\'infrastructure (s\'il en existe)': 'TextEdit', 'Br�ve description de l\'infrastructure ponctuelle': 'TextEdit', 'Coordonn�es GPS': 'TextEdit', '_Coordonn�es GPS_latitude': 'TextEdit', '_Coordonn�es GPS_longitude': 'TextEdit', '_Coordonn�es GPS_altitude': 'TextEdit', '_Coordonn�es GPS_precision': 'TextEdit', 'Photo 1': 'TextEdit', 'Photo 2': 'TextEdit', 'Photo 3': 'TextEdit', 'Photo 4': 'TextEdit', 'L�infrastructure est-elle d�j� en exploitation': 'TextEdit', 'Si oui, quelle est la date de la mise en exploitation de l\'infrastructure ponctuelle ?': 'TextEdit', 'L\'infrastructure ponctuelle est-elle toujours en exploitation ?': 'TextEdit', 'Sinon depuis quand ?': 'TextEdit', '_index': 'Range', '_parent_table_name': 'TextEdit', '_parent_index': 'Range', '_submission__id': 'Range', '_submission__uuid': 'TextEdit', '_submission__submission_time': 'DateTime', '_submission__validation_status': 'TextEdit', '_submission__notes': 'TextEdit', '_submission__status': 'TextEdit', '_submission__submitted_by': 'TextEdit', '_submission___version__': 'TextEdit', '_submission__tags': 'TextEdit', '_submission_meta/rootUuid': 'TextEdit', });
lyr_Section1_1.set('fieldLabels', {'Nom de Infrastructure Ponctuelle': 'no label', 'Autre infrastructure (� pr�ciser)': 'no label', 'Code de l\'infrastructure (s\'il en existe)': 'no label', 'Br�ve description de l\'infrastructure ponctuelle': 'no label', 'Coordonn�es GPS': 'no label', '_Coordonn�es GPS_latitude': 'no label', '_Coordonn�es GPS_longitude': 'no label', '_Coordonn�es GPS_altitude': 'no label', '_Coordonn�es GPS_precision': 'no label', 'Photo 1': 'no label', 'Photo 2': 'no label', 'Photo 3': 'no label', 'Photo 4': 'no label', 'L�infrastructure est-elle d�j� en exploitation': 'no label', 'Si oui, quelle est la date de la mise en exploitation de l\'infrastructure ponctuelle ?': 'no label', 'L\'infrastructure ponctuelle est-elle toujours en exploitation ?': 'no label', 'Sinon depuis quand ?': 'no label', '_index': 'no label', '_parent_table_name': 'no label', '_parent_index': 'no label', '_submission__id': 'no label', '_submission__uuid': 'no label', '_submission__submission_time': 'no label', '_submission__validation_status': 'no label', '_submission__notes': 'no label', '_submission__status': 'no label', '_submission__submitted_by': 'no label', '_submission___version__': 'no label', '_submission__tags': 'no label', '_submission_meta/rootUuid': 'no label', });
lyr_Section1_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});