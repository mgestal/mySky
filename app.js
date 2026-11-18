function openCalendar(){
  const input=document.getElementById('date');
  if(input&&typeof input.showPicker==='function')input.showPicker();
  else if(input){input.focus();input.click();}
}

const slider=document.getElementById('hourSlider'),
selectedTime=document.getElementById('selectedTime'),
thumbLabel=document.getElementById('thumbLabel'),
dawnSeg=document.getElementById('dawnSeg'),
nowLine=document.getElementById('nowLine'),
nowAltitude=document.getElementById('nowAltitude'),
gcMarker=document.getElementById('gcMarker'),
mwMarker=document.getElementById('mwMarker'),
mwPlanePath=document.getElementById('mwPlanePath'),
mwPlane360Path=document.getElementById('mwPlane360Path'),
sunPath=document.getElementById('sunPath'),
sunPath360=document.getElementById('sunPath360'),
moonPath=document.getElementById('moonPath'),
moonPath360=document.getElementById('moonPath360'),
sunPositionMarker=document.getElementById('sunPositionMarker'),
sunPosition360=document.getElementById('sunPosition360'),
moonPositionMarker=document.getElementById('moonPositionMarker'),
moonPosition360=document.getElementById('moonPosition360'),
sunriseMarker360=document.getElementById('sunriseMarker360'),
sunsetMarker360=document.getElementById('sunsetMarker360'),
moonriseMarker360=document.getElementById('moonriseMarker360'),
moonsetMarker360=document.getElementById('moonsetMarker360'),
vlRiseMarker360=document.getElementById('vlRiseMarker360'),
vlRiseTailMarker360=document.getElementById('vlRiseTailMarker360'),
vlSetMarker360=document.getElementById('vlSetMarker360'),
vlSetFrontMarker360=document.getElementById('vlSetFrontMarker360'),
gcRiseMarker360=document.getElementById('gcRiseMarker360'),
gcSetMarker360=document.getElementById('gcSetMarker360'),
moonDot=document.getElementById('moonDot'),
gcAlt=document.getElementById('gcAlt'),
gcAz=document.getElementById('gcAz'),
mwMaxAlt=document.getElementById('mwMaxAlt'),
mwInclination=document.getElementById('mwInclination'),
autoPlay=document.getElementById('autoPlay'),
speedButtons=document.querySelectorAll('[data-speed]'),
btn360=document.getElementById('btn360'),
btnPanorama=document.getElementById('btnPanorama'),
btnInclination=document.getElementById('btnInclination'),
btnTerrain=document.getElementById('btnTerrain'),
btnMeteo=document.getElementById('btnMeteo'),
view360=document.getElementById('view360'),
viewPanorama=document.getElementById('viewPanorama'),
viewInclination=document.getElementById('viewInclination'),
viewTerrain=document.getElementById('viewTerrain'),
viewMeteo=document.getElementById('viewMeteo'),
terrainIframe=document.getElementById('terrainIframe'),
terrainOpenExternal=document.getElementById('terrainOpenExternal'),
nowMarker360=document.getElementById('nowMarker360'),
skyPanel=document.getElementById('skyPanel'),
skyPhoto=document.getElementById('skyPhoto'),
skyStars=document.getElementById('skyStars'),
panoramaHeading=document.getElementById('panoramaHeading'),
panoramaPitchLabel=document.getElementById('panoramaPitchLabel'),
panLeftLabel=document.getElementById('panLeftLabel'),
panCenterLabel=document.getElementById('panCenterLabel'),
panRightLabel=document.getElementById('panRightLabel'),
sunriseMarker=document.getElementById('sunriseMarker'),
sunsetMarker=document.getElementById('sunsetMarker'),
moonriseMarker=document.getElementById('moonriseMarker'),
moonsetMarker=document.getElementById('moonsetMarker'),
objectLayer360=document.getElementById('objectLayer360'),
objectLayerPanorama=document.getElementById('objectLayerPanorama'),
objectSearch=document.getElementById('objectSearch'),
objectResults=document.getElementById('objectResults'),
objectDetail=document.getElementById('objectDetail'),
horizonProfile360=document.getElementById('horizonProfile360'),
horizonFill360=document.getElementById('horizonFill360'),
horizonProfilePanorama=document.getElementById('horizonProfilePanorama'),
horizonFillPanorama=document.getElementById('horizonFillPanorama'),
daySlider=document.getElementById('daySlider'),
dayThumbLabel=document.getElementById('dayThumbLabel'),
skySvg360=document.getElementById('skySvg360'),
sky360Rotate=document.getElementById('sky360Rotate'),
heading360=document.getElementById('heading360'),
satelliteControlsRow=document.getElementById('satelliteControlsRow'),
horizonLayerToggle=document.getElementById('horizonLayerToggle'),
satelliteLayerToggle=document.getElementById('satelliteLayerToggle'),
satZoomIn=document.getElementById('satZoomIn'),
satZoomOut=document.getElementById('satZoomOut'),
satellite360El=document.getElementById('satellite360'),
inclinationSvg=document.getElementById('inclinationSvg'),
inclMwPath=document.getElementById('inclMwPath'),
inclGcMarker=document.getElementById('inclGcMarker'),
inclHorizon=document.getElementById('inclHorizon'),
inclHorizonGlow=document.getElementById('inclHorizonGlow'),
inclGround=document.getElementById('inclGround'),
inclTiltLabel=document.getElementById('inclTiltLabel'),
inclAimLabel=document.getElementById('inclAimLabel'),
inclHorizonLabel=document.getElementById('inclHorizonLabel'),
openConfigModalBtn=document.getElementById('openConfigModal'),
configModal=document.getElementById('configModal'),
closeConfigModalBtn=document.getElementById('closeConfigModal'),
configMapEl=document.getElementById('configMap'),
configFavoritesSelect=document.getElementById('configFavoritesSelect'),
configLocationNameInput=document.getElementById('configLocationName'),
configLatInput=document.getElementById('configLat'),
configLonInput=document.getElementById('configLon'),
configSvgFileInput=document.getElementById('configSvgFile'),
configHorizonOffsetInput=document.getElementById('configHorizonOffset'),
configCurrentHorizonHint=document.getElementById('configCurrentHorizonHint'),
configAddressSearchInput=document.getElementById('configAddressSearch'),
configAddressSearchBtn=document.getElementById('configAddressSearchBtn'),
headerAddressSearchInput=document.getElementById('headerAddressSearch'),
headerAddressSearchBtn=document.getElementById('headerAddressSearchBtn'),
locationTitleEl=document.getElementById('locationTitle'),
locationSubtitleEl=document.getElementById('locationSubtitle'),
configStatus=document.getElementById('configStatus'),
saveFavoriteBtn=document.getElementById('saveFavoriteBtn'),
deleteFavoriteBtn=document.getElementById('deleteFavoriteBtn'),
saveConfigBtn=document.getElementById('saveConfigBtn'),
planningNameInput=document.getElementById('planningName'),
savePlanningBtn=document.getElementById('savePlanningBtn'),
sharePlanningBtn=document.getElementById('sharePlanningBtn'),
planningSelect=document.getElementById('planningSelect'),
deletePlanningBtn=document.getElementById('deletePlanningBtn'),
planningShareUrl=document.getElementById('planningShareUrl'),
planningStatus=document.getElementById('planningStatus'),
planningSelectDescription=document.getElementById('planningSelectDescription'),
favoriteLocationSelect=document.getElementById('favoriteLocationSelect'),
planningManagerModal=document.getElementById('planningManagerModal'),
planningManagerSelect=document.getElementById('planningManagerSelect'),
planningManagerSelectDescription=document.getElementById('planningManagerSelectDescription'),
renamePlanningBtn=document.getElementById('renamePlanningBtn'),
deletePlanningManagerBtn=document.getElementById('deletePlanningManagerBtn'),
sharePlanningManagerBtn=document.getElementById('sharePlanningManagerBtn'),
closePlanningManagerModalBtn=document.getElementById('closePlanningManagerModal'),
planningRenameModal=document.getElementById('planningRenameModal'),
planningRenameInput=document.getElementById('planningRenameInput'),
confirmPlanningRenameBtn=document.getElementById('confirmPlanningRenameBtn'),
cancelPlanningRenameBtn=document.getElementById('cancelPlanningRenameBtn'),
cancelPlanningRenameAction=document.getElementById('cancelPlanningRenameAction'),
headerConfigBtn=document.getElementById('headerConfigBtn'),
configActionMenu=document.getElementById('configActionMenu'),
configModalTitle=document.getElementById('configModalTitle'),
saveCurrentLocationAction=document.getElementById('saveCurrentLocationAction'),
saveCurrentPlanningAction=document.getElementById('saveCurrentPlanningAction'),
openLocationsConfigAction=document.getElementById('openLocationsConfigAction'),
openPlanningManagerAction=document.getElementById('openPlanningManagerAction'),
openVisualizationConfigAction=document.getElementById('openVisualizationConfigAction'),
saveLocationNameModal=document.getElementById('saveLocationNameModal'),
saveCurrentLocationNameInput=document.getElementById('saveCurrentLocationNameInput'),
confirmSaveLocationNameBtn=document.getElementById('confirmSaveLocationNameBtn'),
cancelSaveLocationNameBtn=document.getElementById('cancelSaveLocationNameBtn'),
cancelSaveLocationNameAction=document.getElementById('cancelSaveLocationNameAction');

const panoramaOverlaySvg=document.querySelector('#viewPanorama svg.sky-overlay');

const focalPresetSelects=Array.from(document.querySelectorAll('[data-focal-select]'));

const timelineEventLabels=document.querySelectorAll('.timeline-labels [data-time]');
const timelineHourLabels=document.querySelectorAll('.timeline .hours [data-time]');
const mobileAppTabButtons=document.querySelectorAll('[data-mobile-tab-target]');

let speed=1,timer=null;
let panCenterAz=180;
const PAN_PITCH_MIN=-20;
const PAN_PITCH_MAX=20;
const PAN_PITCH_DRAG_SENSITIVITY=0.08;
const PAN_PITCH_STORAGE_KEY='astroPanPitchDegV1';
let panPitchDeg=loadStoredPanPitch();
let skyCenterAz=0;
let horizonEnabled=true;
let satelliteEnabled=false;
let LAT=Number(window.ASTRO_DATA?.lat ?? 43.37);
let LON=Number(window.ASTRO_DATA?.lon ?? -8.41);
let LOCATION_NAME=String(window.ASTRO_DATA?.locationName || 'A Coruña');
let FAVORITE_LOCATIONS=Array.isArray(window.ASTRO_DATA?.favoriteLocations) ? [...window.ASTRO_DATA.favoriteLocations] : [];
let terrainBaseLocation={lat:LAT, lon:LON, name:LOCATION_NAME};
let terrainOverrideLocation=null;
const PAN_FOV=180;
let PEAKFINDER_FILE=String(window.ASTRO_DATA?.horizonSvg || 'PeakFinder_n43.25450_w8.39506_s_32_3_e_M_m_d.svg');
let FOCAL_PRESET=normalizeFocalPreset(String(window.ASTRO_DATA?.focalPreset || 'na'));
const PEAKFINDER_X_START=240;
const PEAKFINDER_X_SPAN=32760;
const PEAKFINDER_Y_HORIZON=1816;
const PEAKFINDER_PX_PER_DEG=56.8;
const HORIZON_SAMPLES=720;
const SKY_360_HORIZON_RADIUS=238;
const DEFAULT_HORIZON_360_PROFILE_OUTWARD_PX=18;
let HORIZON_360_PROFILE_OUTWARD_PX=normalizeHorizonOffset(window.ASTRO_DATA?.horizonOffset ?? DEFAULT_HORIZON_360_PROFILE_OUTWARD_PX);
const layerState={starField:true,planets:false,constellations:false,deepSky:false};
let selectedObjectId=null;
let horizonAltitudes=null;
let satelliteMap=null;

// Visibility settings for chart markers
const visState={
  gcMarkers: true,
  sunMarkers: true,
  sunPath: true,
  moonMarkers: true,
  moonPath: true,
  vlMarkers: true,
  mwPath: true,
  mwImage: true,
  autoSpeed: true,
};

const gcAltValues=document.querySelectorAll('[data-stat="gcAlt"]');
const gcAzValues=document.querySelectorAll('[data-stat="gcAz"]');
const mwMaxAltValues=document.querySelectorAll('[data-stat="mwMaxAlt"]');
const mwInclinationValues=document.querySelectorAll('[data-stat="mwInclination"]');

const FULL_FRAME_SENSOR={width:36,height:24};

function normalizeFocalPreset(value){
  return ['na','16mm','35mm','50mm','200mm'].includes(value) ? value : 'na';
}

function normalizeHorizonOffset(value){
  const parsed=Number(value);
  if(!Number.isFinite(parsed)) return DEFAULT_HORIZON_360_PROFILE_OUTWARD_PX;
  return Math.max(-40,Math.min(40,parsed));
}

function normalizePanPitch(value){
  const parsed=Number(value);
  if(!Number.isFinite(parsed)) return 0;
  return Math.max(PAN_PITCH_MIN,Math.min(PAN_PITCH_MAX,parsed));
}

function loadStoredPanPitch(){
  try{
    const raw=window.localStorage ? window.localStorage.getItem(PAN_PITCH_STORAGE_KEY) : null;
    if(raw===null) return 0;
    return normalizePanPitch(raw);
  }catch(error){
    return 0;
  }
}

function saveStoredPanPitch(value){
  try{
    if(window.localStorage) window.localStorage.setItem(PAN_PITCH_STORAGE_KEY,String(normalizePanPitch(value)));
  }catch(error){
    // Ignore storage failures (private mode/quota/security restrictions).
  }
}

function getUrlPanPitch(){
  try{
    const params=new URLSearchParams(window.location.search || '');
    if(!params.has('pitch')) return null;
    return normalizePanPitch(params.get('pitch'));
  }catch(error){
    return null;
  }
}

const urlPanPitch=getUrlPanPitch();
if(urlPanPitch!==null){
  panPitchDeg=urlPanPitch;
  saveStoredPanPitch(panPitchDeg);
}

const PLANNINGS_STORAGE_KEY='astroPlannerPlansV1';
let savedPlannings=[];

function clampPlanningT(value){
  const parsed=Math.round(Number(value));
  if(!Number.isFinite(parsed)) return 0;
  return Math.max(-240,Math.min(600,parsed));
}

function formatPlanningTimeFromT(value){
  const t=clampPlanningT(value);
  const sliderValue=1440+t;
  const mins=((sliderValue%1440)+1440)%1440;
  const h=Math.floor(mins/60);
  const m=mins%60;
  return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;
}

function normalizePlanningEntry(plan){
  if(!plan || typeof plan!=='object') return null;
  const name=String(plan.name || '').trim().slice(0,80);
  const locationName=String(plan.locationName || '').trim().slice(0,120);
  const lat=Number(plan.lat);
  const lon=Number(plan.lon);
  const date=String(plan.date || '').trim();
  const t=clampPlanningT(plan.t);
  const pitch=normalizePanPitch(plan.pitch ?? 0);
  if(!name) return null;
  if(!locationName) return null;
  if(!Number.isFinite(lat) || lat<-90 || lat>90) return null;
  if(!Number.isFinite(lon) || lon<-180 || lon>180) return null;
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  return {
    name,
    locationName,
    lat:Number(lat.toFixed(6)),
    lon:Number(lon.toFixed(6)),
    date,
    t,
    pitch,
  };
}

function getStorageForPlannings(){
  const candidates=[window.localStorage, window.sessionStorage].filter(Boolean);
  return candidates.find(storage => {
    try {
      const testKey='__astro_storage_probe__';
      storage.setItem(testKey, '1');
      storage.removeItem(testKey);
      return true;
    } catch (error) {
      return false;
    }
  }) || null;
}

function loadStoredPlannings(){
  let raw='[]';
  const storage=getStorageForPlannings();
  try{
    raw=(storage ? storage.getItem(PLANNINGS_STORAGE_KEY) : null) || '[]';
    const parsed=JSON.parse(raw);
    if(!Array.isArray(parsed)) return [];
    return parsed.map(normalizePlanningEntry).filter(Boolean);
  }catch(error){
    console.warn('No se pudieron leer las planificaciones guardadas.',error);
    return [];
  }
}

function persistStoredPlannings(){
  try{
    const primary=getStorageForPlannings();
    if(primary) primary.setItem(PLANNINGS_STORAGE_KEY,JSON.stringify(savedPlannings));
  }catch(error){
    console.warn('No se pudieron guardar las planificaciones.',error);
  }
}

function buildPlanningUrl(data){
  const base=new URL(window.location.href);
  base.search='';
  base.searchParams.set('date',String(data.date));
  base.searchParams.set('t',String(clampPlanningT(data.t)));
  base.searchParams.set('lat',Number(data.lat).toFixed(6));
  base.searchParams.set('lon',Number(data.lon).toFixed(6));
  base.searchParams.set('loc',String(data.locationName || '').trim() || LOCATION_NAME);
  base.searchParams.set('pitch',String(normalizePanPitch(data.pitch ?? panPitchDeg).toFixed(1)));
  return base.toString();
}

function getCurrentPlanningData(){
  const baseDate=(window.ASTRO_DATA&&window.ASTRO_DATA.date)?window.ASTRO_DATA.date:new Date().toISOString().slice(0,10);
  const currentSlider=slider ? Number(slider.value) : 1440;
  const lat=Number(LAT);
  const lon=Number(LON);
  const locationName=String(LOCATION_NAME || '').trim().slice(0,120);
  if(!Number.isFinite(lat) || lat<-90 || lat>90) return null;
  if(!Number.isFinite(lon) || lon<-180 || lon>180) return null;
  if(!/^\d{4}-\d{2}-\d{2}$/.test(baseDate)) return null;
  if(!locationName) return null;
  return {
    locationName,
    lat:Number(lat.toFixed(6)),
    lon:Number(lon.toFixed(6)),
    date:baseDate,
    t:clampPlanningT(currentSlider-1440),
    pitch:normalizePanPitch(panPitchDeg),
  };
}

function setPlanningStatus(message){
  if(planningStatus) planningStatus.textContent=message;
}

function formatPlanningDescription(plan){
  if(!plan) return '';
  const pitchLabel=plan.pitch>=0?`+${plan.pitch.toFixed(1)}`:plan.pitch.toFixed(1);
  return `${plan.date} ${formatPlanningTimeFromT(plan.t)} · pitch ${pitchLabel}°`;
}

function updatePlanningSelectDescription(select,descriptionEl){
  if(!descriptionEl) return;
  const plan=select ? savedPlannings.find(item=>item.name===select.value) : null;
  descriptionEl.textContent=formatPlanningDescription(plan);
}

function renderPlanningOptions(selectedName=''){
  const selectors=[
    {select:planningSelect, description:planningSelectDescription},
    {select:planningManagerSelect, description:planningManagerSelectDescription},
  ].filter(entry=>entry.select);
  selectors.forEach(({select,description}) => {
    const currentValue=select.value || selectedName || '';
    select.innerHTML='<option value="">Seleccionar planificación</option>';
    savedPlannings.forEach(plan=>{
      const option=document.createElement('option');
      option.value=plan.name;
      option.textContent=plan.name;
      select.appendChild(option);
    });
    if(currentValue && savedPlannings.some(plan=>plan.name===currentValue)){
      select.value=currentValue;
    }
    updatePlanningSelectDescription(select,description);
  });

  if(favoriteLocationSelect){
    const currentFav=favoriteLocationSelect.value;
    favoriteLocationSelect.innerHTML='<option value="">Seleccionar ubicación</option>';
    FAVORITE_LOCATIONS.forEach(favorite => {
      const option=document.createElement('option');
      option.value=JSON.stringify(favorite);
      option.textContent=`${favorite.locationName} · ${Number(favorite.lat).toFixed(6)}, ${Number(favorite.lon).toFixed(6)}`;
      favoriteLocationSelect.appendChild(option);
    });
    if(currentFav && [...favoriteLocationSelect.options].some(opt => opt.value === currentFav)){
      favoriteLocationSelect.value=currentFav;
    }
  }
}

function findMatchingPlanningName(){
  const current=getCurrentPlanningData();
  if(!current) return '';
  const match=savedPlannings.find(plan=>
    plan.locationName===current.locationName &&
    plan.date===current.date &&
    plan.t===current.t &&
    Math.abs((plan.pitch ?? 0)-(current.pitch ?? 0))<0.05 &&
    Math.abs(plan.lat-current.lat)<1e-6 &&
    Math.abs(plan.lon-current.lon)<1e-6
  );
  return match ? match.name : '';
}

function applyPlanningByName(name){
  const targetName=String(name || '').trim();
  if(!targetName) return;
  const plan=savedPlannings.find(item=>item.name===targetName);
  if(!plan){
    setPlanningStatus('La planificación seleccionada no existe.');
    return;
  }
  const url=buildPlanningUrl(plan);
  window.location.href=url;
}

function saveCurrentPlanning({suggestedName, silent=false}={}){
  const inputName=(suggestedName !== undefined ? String(suggestedName).trim() : (planningNameInput ? planningNameInput.value.trim() : '')).slice(0,80);
  const generatedName=inputName || (() => {
    const current=getCurrentPlanningData();
    if(!current) return '';
    return `${current.date} - ${current.locationName}`;
  })();
  const finalName=generatedName.trim();

  if(!finalName){
    setPlanningStatus('No se pudo generar un nombre para la planificación.');
    return;
  }
  const current=getCurrentPlanningData();
  if(!current){
    setPlanningStatus('No se pudo leer la planificación actual.');
    return;
  }
  const plan={...current,name:finalName};
  const existingIndex=savedPlannings.findIndex(item=>item.name.toLowerCase()===finalName.toLowerCase());
  if(existingIndex>=0){
    savedPlannings[existingIndex]=plan;
  }else{
    savedPlannings.push(plan);
  }
  savedPlannings.sort((a,b)=>a.name.localeCompare(b.name,'es'));
  persistStoredPlannings();
  renderPlanningOptions(plan.name);
  if(planningNameInput) planningNameInput.value=plan.name;
  if(!silent) setPlanningStatus(`Planificación guardada: ${plan.name}`);
  return plan.name;
}

function deleteSelectedPlanning(selectedNameOverride=''){
  const selectedName=(selectedNameOverride || (planningSelect ? String(planningSelect.value || '').trim() : '') || (planningManagerSelect ? String(planningManagerSelect.value || '').trim() : '')).trim();
  if(!selectedName){
    setPlanningStatus('Selecciona una planificación para eliminar.');
    return;
  }
  const idx=savedPlannings.findIndex(item=>item.name===selectedName);
  if(idx<0){
    setPlanningStatus('No se encontró la planificación seleccionada.');
    return;
  }
  if(!window.confirm(`¿Seguro que quieres eliminar la planificación "${selectedName}"?`)) return;
  savedPlannings.splice(idx,1);
  persistStoredPlannings();
  renderPlanningOptions();
  if(planningNameInput) planningNameInput.value='';
  if(planningManagerSelect) planningManagerSelect.value='';
  setPlanningStatus(`Planificación eliminada: ${selectedName}`);
}

async function shareCurrentPlanning(currentPlanOverride=null){
  const current=currentPlanOverride || getCurrentPlanningData();
  if(!current){
    setPlanningStatus('No se pudo generar la URL de planificación.');
    return;
  }
  const shareUrl=buildPlanningUrl(current);
  if(planningShareUrl) planningShareUrl.textContent=shareUrl;
  let copied=false;
  if(navigator.clipboard && typeof navigator.clipboard.writeText==='function'){
    try{
      await navigator.clipboard.writeText(shareUrl);
      copied=true;
    }catch(error){
      copied=false;
    }
  }
  setPlanningStatus(copied ? 'URL generada y copiada al portapapeles.' : 'URL generada. Cópiala desde el campo mostrado.');
  return shareUrl;
}

async function loadFavoriteLocationsFallback(){
  if(FAVORITE_LOCATIONS.length) return;
  try{
    const response=await fetch('config.json',{cache:'no-store'});
    if(!response.ok) return;
    const data=await response.json();
    const favorites=Array.isArray(data?.favorites) ? data.favorites : [];
    if(favorites.length) syncFavoriteLocations(favorites);
  }catch(error){
    console.warn('No se pudo recargar la lista de ubicaciones favoritas desde config.json.',error);
  }
}

function initPlannings(){
  savedPlannings=loadStoredPlannings();
  const selectedName=findMatchingPlanningName();
  renderPlanningOptions(selectedName);
  if(planningNameInput && selectedName){
    planningNameInput.value=selectedName;
  }
  if(favoriteLocationSelect){
    favoriteLocationSelect.value='';
  }
  void loadFavoriteLocationsFallback();
}

function openPlanningManagerModal(){
  if(!planningManagerModal) return;
  renderPlanningOptions();
  planningManagerModal.classList.add('open');
  planningManagerModal.setAttribute('aria-hidden','false');
}

function closePlanningManagerModal(){
  if(!planningManagerModal) return;
  planningManagerModal.classList.remove('open');
  planningManagerModal.setAttribute('aria-hidden','true');
  if(planningManagerSelect) planningManagerSelect.value='';
}

function openPlanningRenameModal(){
  if(!planningRenameModal || !planningManagerSelect) return;
  const selected=planningManagerSelect.value;
  if(!selected){
    setPlanningStatus('Selecciona una planificación para renombrarla.');
    return;
  }
  if(planningRenameInput) planningRenameInput.value=selected;
  planningRenameModal.classList.add('open');
  planningRenameModal.setAttribute('aria-hidden','false');
}

function closePlanningRenameModal(){
  if(!planningRenameModal) return;
  planningRenameModal.classList.remove('open');
  planningRenameModal.setAttribute('aria-hidden','true');
  if(planningRenameInput) planningRenameInput.value='';
}

function renameSelectedPlanning(){
  const currentName=planningManagerSelect ? String(planningManagerSelect.value || '').trim() : '';
  const nextName=planningRenameInput ? planningRenameInput.value.trim().slice(0,80) : '';
  if(!currentName || !nextName){
    setPlanningStatus('Selecciona una planificación y escribe el nuevo nombre.');
    return;
  }
  const target=savedPlannings.find(plan => plan.name === currentName);
  if(!target){
    setPlanningStatus('No se encontró la planificación seleccionada.');
    return;
  }
  const duplicate=savedPlannings.find(plan => plan.name.toLowerCase() === nextName.toLowerCase() && plan.name !== currentName);
  if(duplicate){
    setPlanningStatus('Ya existe otra planificación con ese nombre.');
    return;
  }
  target.name=nextName;
  persistStoredPlannings();
  renderPlanningOptions(nextName);
  closePlanningRenameModal();
  setPlanningStatus(`Planificación renombrada: ${nextName}`);
}

function openFavoriteSelection(rawValue){
  if(!rawValue) return;
  try{
    const favorite=JSON.parse(rawValue);
    const lat=Number(favorite.lat);
    const lon=Number(favorite.lon);
    const locationName=String(favorite.locationName || '').trim();
    if(!locationName || !Number.isFinite(lat) || !Number.isFinite(lon)) throw new Error('Favorita inválida');
    applyLocationSelection(lat,lon,locationName);
    if(LOCATION_NAME !== locationName) LOCATION_NAME = locationName;
    // Recargar para actualizar tabla de tiempos y condiciones meteorológicas (datos de servidor)
    window.location.reload();
  }catch(error){
    setPlanningStatus('No se pudo cargar la ubicación favorita.');
  }
}

function focalToFov(focalMm,sensorSizeMm){
  return rad2deg(2*Math.atan(sensorSizeMm/(2*focalMm)));
}

function getProjectionProfile(){
  if(FOCAL_PRESET==='na'){
    return {
      panorama:{hFov:PAN_FOV, yScale:350/75},
      inclination:{hFov:62, yScale:(480*0.85-24)/90},
    };
  }
  const focalMm=Number(FOCAL_PRESET.replace('mm',''));
  const hFov=focalToFov(focalMm,FULL_FRAME_SENSOR.width);
  const vFov=focalToFov(focalMm,FULL_FRAME_SENSOR.height);
  return {
    panorama:{hFov, yScale:350/vFov},
    inclination:{hFov, yScale:(480*0.85-24)/vFov},
  };
}

function syncFocalPresetSelects(value){
  for(const select of focalPresetSelects){
    select.value=value;
  }
}

const PLANET_ORBITAL_ELEMENTS={
  mercury:{N0:48.3313,N1:3.24587e-5,i0:7.0047,i1:5.0e-8,w0:29.1241,w1:1.01444e-5,a0:0.387098,a1:0,e0:0.205635,e1:5.59e-10,M0:168.6562,M1:4.0923344368},
  venus:{N0:76.6799,N1:2.4659e-5,i0:3.3946,i1:2.75e-8,w0:54.8910,w1:1.38374e-5,a0:0.72333,a1:0,e0:0.006773,e1:-1.302e-9,M0:48.0052,M1:1.6021302244},
  earth:{N0:0,N1:0,i0:0,i1:0,w0:282.9404,w1:4.70935e-5,a0:1,a1:0,e0:0.016709,e1:-1.151e-9,M0:356.0470,M1:0.9856002585},
  mars:{N0:49.5574,N1:2.11081e-5,i0:1.8497,i1:-1.78e-8,w0:286.5016,w1:2.92961e-5,a0:1.523688,a1:0,e0:0.093405,e1:2.516e-9,M0:18.6021,M1:0.5240207766},
  jupiter:{N0:100.4542,N1:2.76854e-5,i0:1.3030,i1:-1.557e-7,w0:273.8777,w1:1.64505e-5,a0:5.20256,a1:0,e0:0.048498,e1:4.469e-9,M0:19.8950,M1:0.0830853001},
  saturn:{N0:113.6634,N1:2.3898e-5,i0:2.4886,i1:-1.081e-7,w0:339.3939,w1:2.97661e-5,a0:9.55475,a1:0,e0:0.055546,e1:-9.499e-9,M0:316.9670,M1:0.0334442282},
  uranus:{N0:74.0005,N1:1.3978e-5,i0:0.7733,i1:1.9e-8,w0:96.6612,w1:3.0565e-5,a0:19.18171,a1:-1.55e-8,e0:0.047318,e1:7.45e-9,M0:142.5905,M1:0.011725806},
  neptune:{N0:131.7806,N1:3.0173e-5,i0:1.7700,i1:-2.55e-7,w0:272.8461,w1:-6.027e-6,a0:30.05826,a1:3.313e-8,e0:0.008606,e1:2.15e-9,M0:260.2471,M1:0.005995147},
};

function solveKepler(meanAnomalyRad,eccentricity){
  let eccentricAnomaly=meanAnomalyRad + eccentricity*Math.sin(meanAnomalyRad)*(1 + eccentricity*Math.cos(meanAnomalyRad));
  for(let iteration=0; iteration<8; iteration++){
    const delta=(eccentricAnomaly - eccentricity*Math.sin(eccentricAnomaly) - meanAnomalyRad)/(1 - eccentricity*Math.cos(eccentricAnomaly));
    eccentricAnomaly -= delta;
    if(Math.abs(delta) < 1e-7) break;
  }
  return eccentricAnomaly;
}

function heliocentricPlanetPosition(planetName,dateObj){
  const elements=PLANET_ORBITAL_ELEMENTS[planetName];
  if(!elements) return null;
  const d=julianDate(dateObj)-2451543.5;
  const N=deg2rad(norm360(elements.N0 + elements.N1*d));
  const i=deg2rad(elements.i0 + elements.i1*d);
  const w=deg2rad(norm360(elements.w0 + elements.w1*d));
  const a=elements.a0 + elements.a1*d;
  const e=elements.e0 + elements.e1*d;
  const M=deg2rad(norm360(elements.M0 + elements.M1*d));
  const E=solveKepler(M,e);
  const xv=a*(Math.cos(E)-e);
  const yv=a*(Math.sqrt(1-e*e)*Math.sin(E));
  const v=Math.atan2(yv,xv);
  const r=Math.sqrt(xv*xv + yv*yv);
  const xh=r*(Math.cos(N)*Math.cos(v+w) - Math.sin(N)*Math.sin(v+w)*Math.cos(i));
  const yh=r*(Math.sin(N)*Math.cos(v+w) + Math.cos(N)*Math.sin(v+w)*Math.cos(i));
  const zh=r*(Math.sin(v+w)*Math.sin(i));
  return {xh,yh,zh};
}

function planetEq(planetName,dateObj){
  const earth=heliocentricPlanetPosition('earth',dateObj);
  const planet=heliocentricPlanetPosition(planetName,dateObj);
  if(!earth || !planet) return null;
  const xg=planet.xh-earth.xh;
  const yg=planet.yh-earth.yh;
  const zg=planet.zh-earth.zh;
  const d=julianDate(dateObj)-2451543.5;
  const ecl=deg2rad(23.4393 - 3.563e-7*d);
  const xe=xg;
  const ye=yg*Math.cos(ecl) - zg*Math.sin(ecl);
  const ze=yg*Math.sin(ecl) + zg*Math.cos(ecl);
  return {
    ra:norm360(rad2deg(Math.atan2(ye,xe))),
    dec:rad2deg(Math.atan2(ze,Math.sqrt(xe*xe + ye*ye))),
  };
}

const objectCatalog=[
  {id:'jupiter', label:'Júpiter', category:'planets', kind:'point', body:'jupiter', magnitude:'-2.0'},
  {id:'venus', label:'Venus', category:'planets', kind:'point', body:'venus', magnitude:'-4.1'},
  {id:'mars', label:'Marte', category:'planets', kind:'point', body:'mars', magnitude:'1.1'},
  {id:'orion', label:'Orión', category:'constellations', kind:'constellation', stars:[
    {ra:88.79, dec:7.41},
    {ra:81.28, dec:6.35},
    {ra:85.19, dec:-1.94},
    {ra:84.05, dec:-1.20},
    {ra:83.00, dec:-0.30}
  ], magnitude:'-'},
  {id:'cygnus', label:'Cisne', category:'constellations', kind:'constellation', stars:[
    {ra:310.36, dec:45.28},
    {ra:305.56, dec:40.26},
    {ra:292.68, dec:27.96}
  ], magnitude:'-'},
  {id:'m31', label:'M31 Andrómeda', category:'deepSky', kind:'point', ra:10.6847, dec:41.2692, magnitude:'3.4'},
  {id:'m42', label:'M42 Orión', category:'deepSky', kind:'point', ra:83.8221, dec:-5.3911, magnitude:'4.0'},
  {id:'m13', label:'M13 Hércules', category:'deepSky', kind:'point', ra:250.423, dec:36.461, magnitude:'5.8'},
  {id:'m8', label:'M8 Laguna', category:'deepSky', kind:'point', ra:270.925, dec:-24.385, magnitude:'6.0'},
  {id:'cassiopeia', label:'Casiopea', category:'constellations', kind:'constellation', stars:[
    {ra:10.67, dec:56.54},
    {ra:2.44, dec:59.15},
    {ra:3.21, dec:60.74},
    {ra:21.29, dec:60.24},
    {ra:28.60, dec:63.67}
  ], magnitude:'-'},
  {id:'ursamajor', label:'Osa Mayor', category:'constellations', kind:'constellation', stars:[
    {ra:165.93, dec:61.76},
    {ra:165.93, dec:56.38},
    {ra:206.89, dec:49.31},
    {ra:200.98, dec:54.93},
    {ra:193.51, dec:55.96},
    {ra:178.46, dec:47.78}
  ], magnitude:'-'},
  {id:'lyra', label:'Lira', category:'constellations', kind:'constellation', stars:[
    {ra:279.23, dec:38.78},
    {ra:284.73, dec:33.36},
    {ra:284.72, dec:32.69},
    {ra:286.76, dec:39.67}
  ], magnitude:'-'},
  {id:'scorpius', label:'Escorpio', category:'constellations', kind:'constellation', stars:[
    {ra:244.43, dec:-26.43},
    {ra:263.90, dec:-37.10},
    {ra:264.30, dec:-42.82},
    {ra:261.33, dec:-38.97},
    {ra:248.97, dec:-28.23}
  ], magnitude:'-'}
];

function deg2rad(d){return d*Math.PI/180;}
function rad2deg(r){return r*180/Math.PI;}
function norm360(d){d%=360; return d<0?d+360:d;}
function signedAzDiff(az,center){return ((az-center+540)%360)-180;}

function minutesToLabel(v){
  v=Number(v);
  const mins=v%1440,h=Math.floor(mins/60),m=mins%60;
  return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;
}

function formatPeakfinderDate(dateObj){
  if(!(dateObj instanceof Date) || Number.isNaN(dateObj.getTime())) return '';
  return dateObj.toISOString().replace(/\.\d{3}Z$/,'Z');
}

function getSelectedTerrainDate(){
  const astro=window.ASTRO_DATA||{};
  return dateForTimeLabel(astro.sunset,false);
}

function buildPeakfinderUrl(lat,lon,name,dateObj){
  const safeLat=Number.isFinite(Number(lat)) ? Number(lat) : 43.37;
  const safeLon=Number.isFinite(Number(lon)) ? Number(lon) : -8.41;
  const safeName=String(name || '').trim() || 'Ubicacion';
  const params=new URLSearchParams({
    lat: safeLat.toFixed(6),
    lng: safeLon.toFixed(6),
    fov: '110',
    cfg: 'es',
    name: safeName,
  });
  const formattedDate=formatPeakfinderDate(dateObj);
  if(formattedDate) params.set('date',formattedDate);
  return `https://www.peakfinder.com/es/?${params.toString()}`;
}

function setTerrainBaseLocation(lat,lon,name){
  terrainBaseLocation={
    lat:Number.isFinite(Number(lat)) ? Number(lat) : LAT,
    lon:Number.isFinite(Number(lon)) ? Number(lon) : LON,
    name:String(name || '').trim() || LOCATION_NAME,
  };
}

function getTerrainLocation(){
  return terrainOverrideLocation || terrainBaseLocation;
}

function updateTerrainView(latOverride,lonOverride,nameOverride,dateOverride){
  if(!terrainIframe && !terrainOpenExternal) return;
  const terrainLocation=getTerrainLocation();
  const lat=Number.isFinite(Number(latOverride)) ? Number(latOverride) : terrainLocation.lat;
  const lon=Number.isFinite(Number(lonOverride)) ? Number(lonOverride) : terrainLocation.lon;
  const locationName=String(nameOverride || '').trim() || terrainLocation.name;
  const selectedDate=dateOverride instanceof Date ? dateOverride : getSelectedTerrainDate();
  const url=buildPeakfinderUrl(lat,lon,locationName,selectedDate);
  if(terrainIframe && terrainIframe.src!==url) terrainIframe.src=url;
  if(terrainOpenExternal){
    terrainOpenExternal.href=url;
    terrainOpenExternal.setAttribute('aria-label',`Abrir perfil del terreno de ${locationName} en Peakfinder`);
  }
}

function setView(mode){
  const is360=mode==='360';
  const isPanorama=mode==='panorama';
  const isInclination=mode==='inclination';
  const isTerrain=mode==='terrain';
  const isMeteo=mode==='meteo';
  view360.classList.toggle('active',is360);
  viewPanorama.classList.toggle('active',isPanorama);
  if(viewInclination) viewInclination.classList.toggle('active',isInclination);
  if(viewTerrain) viewTerrain.classList.toggle('active',isTerrain);
  if(viewMeteo) viewMeteo.classList.toggle('active',isMeteo);
  btn360.classList.toggle('active',is360);
  btnPanorama.classList.toggle('active',isPanorama);
  if(btnInclination) btnInclination.classList.toggle('active',isInclination);
  if(btnTerrain) btnTerrain.classList.toggle('active',isTerrain);
  if(btnMeteo) btnMeteo.classList.toggle('active',isMeteo);
  if(satelliteControlsRow) satelliteControlsRow.style.display=is360?'flex':'none';
  if(is360 && satelliteEnabled && satelliteMap){
    setTimeout(()=>{ if(satelliteMap) satelliteMap.invalidateSize(); },80);
  }
  if(isTerrain) updateTerrainView();
  localStorage.setItem('selectedView',mode);
}

const MOBILE_APP_TABS=new Set(['summary','360','panorama','inclination','terrain','favorites','conditions','meteo']);
const MOBILE_APP_TAB_VIEWS=new Set(['360','panorama','inclination','terrain','meteo']);
function setMobileAppTab(tab){
  const selectedTab=MOBILE_APP_TABS.has(tab) ? tab : 'summary';
  if(document.body.dataset.mobileTab!==selectedTab) window.scrollTo(0,0);
  document.body.dataset.mobileTab=selectedTab;
  mobileAppTabButtons.forEach(button=>{
    if(button.dataset.mobileTabTarget===selectedTab) button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  });
  if(MOBILE_APP_TAB_VIEWS.has(selectedTab)) setView(selectedTab);
  if(selectedTab==='summary' || MOBILE_APP_TAB_VIEWS.has(selectedTab)) updateTimelineLabelPositions();
  localStorage.setItem('mobileAppTab',selectedTab);
}

mobileAppTabButtons.forEach(button=>{
  button.addEventListener('click',()=>setMobileAppTab(button.dataset.mobileTabTarget || 'summary'));
});
btn360.addEventListener('click',()=>setMobileAppTab('360'));
btnPanorama.addEventListener('click',()=>setMobileAppTab('panorama'));
if(btnInclination) btnInclination.addEventListener('click',()=>setMobileAppTab('inclination'));
if(btnTerrain) btnTerrain.addEventListener('click',()=>setMobileAppTab('terrain'));
if(btnMeteo) btnMeteo.addEventListener('click',()=>setMobileAppTab('meteo'));

// Boton "Ocultar paneles": oculta las columnas laterales para ampliar la vista central.
const btnLayoutFocus=document.getElementById('btnLayoutFocus');
function setLayoutFocus(enabled){
  document.body.classList.toggle('layout-focus',enabled);
  if(btnLayoutFocus){
    btnLayoutFocus.setAttribute('aria-pressed',String(enabled));
    btnLayoutFocus.textContent=enabled ? 'Mostrar paneles' : 'Ocultar paneles';
    btnLayoutFocus.title=enabled ? 'Mostrar de nuevo los paneles laterales' : 'Ocultar los paneles laterales para ampliar la vista central';
  }
  try{ localStorage.setItem('layoutFocus',enabled ? '1' : '0'); }catch(e){}
  requestAnimationFrame(()=>{
    window.dispatchEvent(new Event('resize'));
    if(satelliteMap) satelliteMap.invalidateSize();
  });
}
if(btnLayoutFocus){
  btnLayoutFocus.addEventListener('click',()=>setLayoutFocus(!document.body.classList.contains('layout-focus')));
  let storedLayoutFocus=false;
  try{ storedLayoutFocus=localStorage.getItem('layoutFocus')==='1'; }catch(e){}
  setLayoutFocus(storedLayoutFocus);
}

// Boton "Modo nocturno": filtro rojo de toda la pagina (ver html.night-mode en index.php).
const btnNightMode=document.getElementById('btnNightMode');
function setNightMode(enabled){
  document.documentElement.classList.toggle('night-mode',enabled);
  if(btnNightMode){
    btnNightMode.setAttribute('aria-pressed',String(enabled));
    btnNightMode.textContent=enabled ? 'Modo normal' : 'Modo nocturno';
    btnNightMode.title=enabled ? 'Volver a los colores normales' : 'Modo nocturno: tonos rojos para no deslumbrar';
  }
  try{ localStorage.setItem('nightMode',enabled ? '1' : '0'); }catch(e){}
}
if(btnNightMode){
  btnNightMode.addEventListener('click',()=>setNightMode(!document.documentElement.classList.contains('night-mode')));
  setNightMode(document.documentElement.classList.contains('night-mode'));
}
document.documentElement.classList.add('mobile-app-tabs-ready');

function julianDate(dateObj){ return dateObj.getTime()/86400000 + 2440587.5; }

function gmstDeg(jd){
  const T=(jd-2451545.0)/36525.0;
  return norm360(280.46061837 + 360.98564736629*(jd-2451545.0) + 0.000387933*T*T - T*T*T/38710000.0);
}

function lstDeg(dateObj){ return norm360(gmstDeg(julianDate(dateObj)) + LON); }

// Galactic -> equatorial J2000 using the standard rotation matrix.
// l,b in degrees. Returns RA/Dec in degrees.
function galToEq(lDeg,bDeg){
  const l=deg2rad(lDeg), b=deg2rad(bDeg);
  const xg=Math.cos(b)*Math.cos(l);
  const yg=Math.cos(b)*Math.sin(l);
  const zg=Math.sin(b);

  const xeq = -0.0548755604*xg + 0.4941094279*yg - 0.8676661490*zg;
  const yeq = -0.8734370902*xg - 0.4448296300*yg - 0.1980763734*zg;
  const zeq = -0.4838350155*xg + 0.7469822445*yg + 0.4559837762*zg;

  return {ra:norm360(rad2deg(Math.atan2(yeq,xeq))), dec:rad2deg(Math.asin(zeq))};
}

function eqToAltAz(raDeg,decDeg,dateObj){
  const H=deg2rad(norm360(lstDeg(dateObj)-raDeg));
  const lat=deg2rad(LAT), dec=deg2rad(decDeg);
  const alt=Math.asin(Math.sin(lat)*Math.sin(dec)+Math.cos(lat)*Math.cos(dec)*Math.cos(H));
  const az=Math.atan2(-Math.sin(H), Math.tan(dec)*Math.cos(lat)-Math.sin(lat)*Math.cos(H));
  return {alt:rad2deg(alt), az:norm360(rad2deg(az))};
}

function directionName(az){
  az=norm360(az);
  if(az>=337.5 || az<22.5) return 'N';
  if(az>=22.5 && az<67.5) return 'NE';
  if(az>=67.5 && az<112.5) return 'E';
  if(az>=112.5 && az<157.5) return 'SE';
  if(az>=157.5 && az<202.5) return 'S';
  if(az>=202.5 && az<247.5) return 'SO';
  if(az>=247.5 && az<292.5) return 'O';
  return 'NO';
}

function setStatValues(nodes,text){
  nodes.forEach(node=>{node.textContent=text;});
}

function dateForSliderMinutes(sliderMinutes){
  const baseDate=(window.ASTRO_DATA&&window.ASTRO_DATA.date)?window.ASTRO_DATA.date:new Date().toISOString().slice(0,10);
  const [y,m,d]=baseDate.split('-').map(Number);
  let minutes=Number(sliderMinutes);
  const dayOffset=minutes>=1440?1:0;
  minutes%=1440;
  return new Date(y,m-1,d+dayOffset,Math.floor(minutes/60),minutes%60,0);
}

function projectPanorama(az,alt){
  const profile=getProjectionProfile().panorama;
  const d=signedAzDiff(az,panCenterAz);
  const visible=alt>0 && Math.abs(d)<=profile.hFov/2;
  const x=500+(d/(profile.hFov/2))*500;
  const projectedAlt=Math.max(-25,Math.min(90,alt-panPitchDeg));
  const y=430-(projectedAlt*profile.yScale);
  return {x,y,visible};
}

function project360(az,alt){
  if(alt<=0) return {x:0,y:0,visible:false};
  const cx=320, cy=320, r=SKY_360_HORIZON_RADIUS*(1-Math.min(90,alt)/90);
  const a=deg2rad(az-90);
  return {x:cx+r*Math.cos(a), y:cy+r*Math.sin(a), visible:true, r};
}

// Cerca del cenit el acimut se vuelve indefinido (radio ~0): cortar el trazo ahi
// evita una linea recta artificial que cruza todo el disco por el centro.
const DOME_ZENITH_GAP_RADIUS=18;
function isDomeZenithJump(prevPoint,currPoint){
  if(!prevPoint) return false;
  return prevPoint.r<DOME_ZENITH_GAP_RADIUS || currPoint.r<DOME_ZENITH_GAP_RADIUS;
}

function project360WithHorizon(az,alt){
  const cx=320, cy=320;
  const terrainRadius=SKY_360_HORIZON_RADIUS+HORIZON_360_PROFILE_OUTWARD_PX;
  const r=terrainRadius*(1-Math.min(90,Math.max(0,alt))/90);
  const a=deg2rad(az-90);
  return {x:cx+r*Math.cos(a), y:cy+r*Math.sin(a)};
}

function project360Outer(az){
  const cx=320, cy=320, r=286;
  const a=deg2rad(az-90);
  return {x:cx+r*Math.cos(a), y:cy+r*Math.sin(a)};
}

function parsePathPoints(pathD){
  const points=[];
  const re=/[ML]\s*([\d.]+),([\d.]+)/g;
  let match;
  while((match=re.exec(pathD))!==null){
    points.push({x:Number(match[1]), y:Number(match[2])});
  }
  return points;
}

function peakfinderXToAz(x){
  return norm360(((x-PEAKFINDER_X_START)/PEAKFINDER_X_SPAN)*360);
}

function peakfinderYToAlt(y){
  return (PEAKFINDER_Y_HORIZON-y)/PEAKFINDER_PX_PER_DEG;
}

function parsePeakfinderHorizon(svgText){
  const parser=new DOMParser();
  const doc=parser.parseFromString(svgText,'image/svg+xml');
  const paths=[...doc.querySelectorAll('g#lines path[d]')];
  if(!paths.length) return null;

  const minYBySample=new Array(HORIZON_SAMPLES).fill(Infinity);

  const registerPoint=(x,y)=>{
    if(!Number.isFinite(x) || !Number.isFinite(y)) return;
    if(x<PEAKFINDER_X_START || x>PEAKFINDER_X_START+PEAKFINDER_X_SPAN) return;
    const az=peakfinderXToAz(x);
    const idx=Math.max(0,Math.min(HORIZON_SAMPLES-1,Math.round((az/360)*(HORIZON_SAMPLES-1))));
    if(y<minYBySample[idx]) minYBySample[idx]=y;
  };

  paths.forEach(path=>{
    const points=parsePathPoints(path.getAttribute('d')||'');
    if(points.length<2) return;
    for(let i=1;i<points.length;i++){
      const p0=points[i-1], p1=points[i];
      const steps=Math.max(1,Math.ceil(Math.abs(p1.x-p0.x)/8));
      for(let step=0;step<=steps;step++){
        const t=step/steps;
        registerPoint(p0.x+(p1.x-p0.x)*t, p0.y+(p1.y-p0.y)*t);
      }
    }
  });

  let lastValid=null;
  for(let i=0;i<HORIZON_SAMPLES;i++){
    if(minYBySample[i]!==Infinity){
      lastValid=minYBySample[i];
    }else if(lastValid!==null){
      minYBySample[i]=lastValid;
    }
  }
  lastValid=null;
  for(let i=HORIZON_SAMPLES-1;i>=0;i--){
    if(minYBySample[i]!==Infinity){
      lastValid=minYBySample[i];
    }else if(lastValid!==null){
      minYBySample[i]=lastValid;
    }
  }

  return minYBySample.map(y=>{
    if(y===Infinity) return null;
    return Math.max(0,Math.min(25,peakfinderYToAlt(y)));
  });
}

function renderHorizonProfile360(){
  if(!horizonProfile360 || !horizonFill360 || !horizonAltitudes) return;
  let profilePath='';
  const terrain=[];
  const outer=[];
    for(let i=0; i<horizonAltitudes.length; i++){
    const alt=horizonAltitudes[i];
    if(alt===null) continue;
    const az=(i/(horizonAltitudes.length-1))*360;
    const pTerrain=project360WithHorizon(az,alt);
    const pOuter=project360Outer(az);
    terrain.push(pTerrain);
    outer.push(pOuter);
    profilePath += profilePath ? `L ${pTerrain.x.toFixed(1)} ${pTerrain.y.toFixed(1)} ` : `M ${pTerrain.x.toFixed(1)} ${pTerrain.y.toFixed(1)} `;
  }
  if(!terrain.length){
    horizonProfile360.setAttribute('d','');
    horizonFill360.setAttribute('d','');
    return;
  }
  let fillPath=`M ${terrain[0].x.toFixed(1)} ${terrain[0].y.toFixed(1)} `;
  for(let i=1;i<terrain.length;i++) fillPath += `L ${terrain[i].x.toFixed(1)} ${terrain[i].y.toFixed(1)} `;
  for(let i=outer.length-1;i>=0;i--) fillPath += `L ${outer[i].x.toFixed(1)} ${outer[i].y.toFixed(1)} `;
  fillPath += 'Z';
  horizonProfile360.setAttribute('d',profilePath.trim());
  horizonFill360.setAttribute('d',fillPath.trim());
}

function renderHorizonProfilePanorama(){
  if(!horizonProfilePanorama || !horizonFillPanorama || !horizonAltitudes) return;
  const profile=getProjectionProfile().panorama;
  const getHorizonAlt=(az)=>{
    const n=horizonAltitudes.length;
    if(n<2) return null;
    const pos=(norm360(az)/360)*(n-1);
    const i0=Math.floor(pos);
    const i1=(i0+1)%(n-1);
    const t=pos-i0;
    const a0=horizonAltitudes[i0];
    const a1=horizonAltitudes[i1];
    if(a0===null && a1===null) return null;
    if(a0===null) return a1;
    if(a1===null) return a0;
    return a0 + (a1-a0)*t;
  };

  const points=[];
    for(let x=0; x<=1000; x+=2){
    const d=((x-500)/500)*(profile.hFov/2);
    const az=norm360(panCenterAz+d);
    const alt=getHorizonAlt(az);
    if(alt===null) continue;
    const projectedAlt=Math.max(-25,Math.min(90,alt-panPitchDeg));
    const y=430-(projectedAlt*profile.yScale);
    points.push({x,y});
  }

  if(points.length<2){
    horizonProfilePanorama.setAttribute('d','');
    horizonFillPanorama.setAttribute('d','');
    return;
  }
  let profilePath=`M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)} `;
  for(let i=1;i<points.length;i++) profilePath += `L ${points[i].x.toFixed(1)} ${points[i].y.toFixed(1)} `;
  let fillPath=profilePath + `L ${points[points.length-1].x.toFixed(1)} 560 L ${points[0].x.toFixed(1)} 560 Z`;
  horizonProfilePanorama.setAttribute('d',profilePath.trim());
  horizonFillPanorama.setAttribute('d',fillPath.trim());
}

async function loadHorizonProfile(){
  if(!horizonProfile360) return;
  try{
    const response=await fetch(PEAKFINDER_FILE,{cache:'no-store'});
    if(!response.ok) throw new Error(`HTTP ${response.status}`);
    const text=await response.text();
    horizonAltitudes=parsePeakfinderHorizon(text);
    renderHorizonProfile360();
    renderHorizonProfilePanorama();
  }catch(error){
    horizonAltitudes=null;
    horizonProfile360.setAttribute('d','');
    if(horizonFill360) horizonFill360.setAttribute('d','');
    if(horizonProfilePanorama) horizonProfilePanorama.setAttribute('d','');
    if(horizonFillPanorama) horizonFillPanorama.setAttribute('d','');
    console.warn('No se pudo cargar el perfil de horizonte PeakFinder.',error);
  }
}

function ensureValidCoordinates(){
  if(!Number.isFinite(LAT) || LAT<-90 || LAT>90) LAT=43.37;
  if(!Number.isFinite(LON) || LON<-180 || LON>180) LON=-8.41;
}

function updateSatellite360Rotation(){
  if(!satellite360El) return;
  satellite360El.style.transform=`rotate(${-skyCenterAz}deg)`;
}

function initSatellite360Map(){
  if(typeof L==='undefined' || !satellite360El || satelliteMap) return;
  const terrainLocation=getTerrainLocation();
  satelliteMap=L.map(satellite360El,{
    zoomControl:false,
    attributionControl:true,
    dragging:false,
    scrollWheelZoom:false,
    doubleClickZoom:false,
    boxZoom:false,
    keyboard:false,
    touchZoom:false
  }).setView([terrainLocation.lat,terrainLocation.lon],15);

  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{
    attribution:'Tiles &copy; Esri'
  }).addTo(satelliteMap);

  satelliteMap.on('move',()=>{
    const center=satelliteMap ? satelliteMap.getCenter() : null;
    if(!center) return;
    terrainOverrideLocation={
      lat:center.lat,
      lon:center.lng,
      name:getTerrainLocation().name,
    };
    updateTerrainView(center.lat,center.lng,terrainOverrideLocation.name);
  });

  updateSatellite360Rotation();
}

function setSatelliteLayerEnabled(enabled){
  satelliteEnabled=!!enabled;
  if(satelliteLayerToggle) satelliteLayerToggle.checked=satelliteEnabled;
  if(satZoomIn) satZoomIn.disabled=!satelliteEnabled;
  if(satZoomOut) satZoomOut.disabled=!satelliteEnabled;

  if(satelliteEnabled){
    initSatellite360Map();
    if(satellite360El) satellite360El.classList.add('active');
    const skyBg360=document.getElementById('skyBg360');
    if(skyBg360) skyBg360.classList.add('hidden');
    if(satelliteMap){
      const terrainLocation=getTerrainLocation();
      satelliteMap.setView([terrainLocation.lat,terrainLocation.lon],satelliteMap.getZoom()||15);
      setTimeout(()=>{ if(satelliteMap) satelliteMap.invalidateSize(); },80);
    }
  }else{
    if(satellite360El) satellite360El.classList.remove('active');
    const skyBg360=document.getElementById('skyBg360');
    if(skyBg360) skyBg360.classList.remove('hidden');
  }

  applyHorizonVisibility360();

  localStorage.setItem('satelliteLayer360',satelliteEnabled?'1':'0');
}

function applyHorizonVisibility360(){
  const displayValue=horizonEnabled ? '' : 'none';
  if(horizonProfile360) horizonProfile360.style.display=displayValue;
  if(horizonFill360) horizonFill360.style.display=displayValue;
}

function setHorizonLayerEnabled(enabled){
  horizonEnabled=!!enabled;
  if(horizonLayerToggle) horizonLayerToggle.checked=horizonEnabled;
  applyHorizonVisibility360();
  localStorage.setItem('horizonLayer360',horizonEnabled ? '1' : '0');
}

let configMap=null;
let configMarker=null;
let configMapBaseLayers=null;
let configMapLayerControl=null;

function syncFavoriteLocations(favorites){
  FAVORITE_LOCATIONS=Array.isArray(favorites) ? favorites.filter(favorite => favorite && Number.isFinite(Number(favorite.lat)) && Number.isFinite(Number(favorite.lon)) && String(favorite.locationName || '').trim()) : [];
  FAVORITE_LOCATIONS=FAVORITE_LOCATIONS.map(favorite=>({
    ...favorite,
    horizonOffset: normalizeHorizonOffset(favorite?.horizonOffset ?? HORIZON_360_PROFILE_OUTWARD_PX),
  }));
  if(window.ASTRO_DATA) window.ASTRO_DATA.favoriteLocations=FAVORITE_LOCATIONS;
  if(!configFavoritesSelect) return;

  const currentValue=configFavoritesSelect.value;
  configFavoritesSelect.innerHTML='<option value="">Seleccionar ubicación</option>';
  FAVORITE_LOCATIONS.forEach(favorite => {
    const option=document.createElement('option');
    option.value=JSON.stringify(favorite);
    const horizonSvg=String(favorite.horizonSvg || '').trim();
    const horizonLabel=horizonSvg && horizonSvg!=='default.svg' ? ' · Horizonte guardado' : ' · Horizonte por defecto';
    option.textContent=`${favorite.locationName} · ${Number(favorite.lat).toFixed(6)}, ${Number(favorite.lon).toFixed(6)}${horizonLabel}`;
    configFavoritesSelect.appendChild(option);
  });
  if([...configFavoritesSelect.options].some(option => option.value===currentValue)){
    configFavoritesSelect.value=currentValue;
  }
}

function updateCurrentHorizonHint(fileName){
  if(!configCurrentHorizonHint) return;
  const value=String(fileName || '').trim() || 'default.svg';
  configCurrentHorizonHint.textContent=`Horizonte actual: ${value}`;
}

function applyFavoriteSelection(rawValue){
  if(!rawValue) return;
  try{
    const favorite=JSON.parse(rawValue);
    const lat=Number(favorite.lat);
    const lon=Number(favorite.lon);
    const locationName=String(favorite.locationName || '').trim();
    const favoriteHorizonSvg=String(favorite.horizonSvg || '').trim();
    const favoriteHorizonOffset=normalizeHorizonOffset(favorite.horizonOffset ?? HORIZON_360_PROFILE_OUTWARD_PX);
    const horizonSvgToLoad=favoriteHorizonSvg || 'default.svg';
    if(!locationName || !Number.isFinite(lat) || !Number.isFinite(lon)) throw new Error('Favorita inválida');
    if(configLocationNameInput) configLocationNameInput.value=locationName;
    if(configLatInput) configLatInput.value=lat.toFixed(6);
    if(configLonInput) configLonInput.value=lon.toFixed(6);
    if(configMarker) configMarker.setLatLng([lat,lon]);
    if(configMap) configMap.setView([lat,lon],13);
    if(configHorizonOffsetInput) configHorizonOffsetInput.value=favoriteHorizonOffset.toFixed(1);
    PEAKFINDER_FILE=horizonSvgToLoad;
    HORIZON_360_PROFILE_OUTWARD_PX=favoriteHorizonOffset;
    terrainOverrideLocation=null;
    setTerrainBaseLocation(lat,lon,locationName);
    updateCurrentHorizonHint(PEAKFINDER_FILE);
    if(window.ASTRO_DATA){
      window.ASTRO_DATA.horizonSvg=horizonSvgToLoad;
      window.ASTRO_DATA.horizonOffset=HORIZON_360_PROFILE_OUTWARD_PX;
    }
    if(satelliteMap && satelliteEnabled) satelliteMap.setView([lat,lon],satelliteMap.getZoom()||15);
    updateTerrainView(lat,lon,locationName);
    loadHorizonProfile();
    queueSkyUpdate();
    if(configStatus) configStatus.textContent=`Favorita cargada: ${locationName}`;
  }catch(error){
    if(configStatus) configStatus.textContent='No se pudo cargar la favorita seleccionada.';
  }
}

function formatCoordinateLabel(lat, lon){
  const latAbs=Math.abs(lat);
  const lonAbs=Math.abs(lon);
  const latCard=lat >= 0 ? 'N' : 'S';
  const lonCard=lon >= 0 ? 'E' : 'O';
  return `${latAbs.toFixed(4)}° ${latCard}, ${lonAbs.toFixed(4)}° ${lonCard}`;
}

function updateLocationHeaderDisplay(){
  if(locationTitleEl) locationTitleEl.textContent=LOCATION_NAME;
  if(locationSubtitleEl) locationSubtitleEl.textContent=formatCoordinateLabel(LAT, LON);
  document.title=`MySky @ ${LOCATION_NAME}`;
}

function syncLocationUrl(lat, lon, name){
  try{
    const url=new URL(window.location.href);
    url.searchParams.set('lat', Number(lat).toFixed(6));
    url.searchParams.set('lon', Number(lon).toFixed(6));
    url.searchParams.set('loc', String(name || LOCATION_NAME || '').trim().slice(0,120) || 'Ubicación');
    window.history.replaceState({}, '', url);
  }catch(error){
    console.warn('No se pudo actualizar la URL de ubicación.', error);
  }
}

function applyLocationSelection(lat, lon, name){
  const nextLat=Number(lat);
  const nextLon=Number(lon);
  const nextName=String(name || '').trim();
  if(!Number.isFinite(nextLat) || nextLat<-90 || nextLat>90 || !Number.isFinite(nextLon) || nextLon<-180 || nextLon>180){
    return false;
  }

  LAT=nextLat;
  LON=nextLon;
  LOCATION_NAME=nextName || LOCATION_NAME;
  terrainOverrideLocation=null;
  setTerrainBaseLocation(LAT,LON,LOCATION_NAME);
  if(configLatInput) configLatInput.value=LAT.toFixed(6);
  if(configLonInput) configLonInput.value=LON.toFixed(6);
  if(configLocationNameInput) configLocationNameInput.value=LOCATION_NAME;
  if(satelliteMap && satelliteEnabled) satelliteMap.setView([LAT,LON],satelliteMap.getZoom()||15);
  if(window.ASTRO_DATA){
    window.ASTRO_DATA.lat=LAT;
    window.ASTRO_DATA.lon=LON;
    window.ASTRO_DATA.locationName=LOCATION_NAME;
  }
  syncLocationUrl(LAT, LON, LOCATION_NAME);
  updateLocationHeaderDisplay();
  updateTerrainView(LAT,LON,LOCATION_NAME);
  loadHorizonProfile();
  queueSkyUpdate();
  return true;
}

function setConfigView(view){
  const target=view === 'visualization' ? 'visualization' : 'locations';
  const tabs=document.querySelectorAll('[data-config-view]');
  const panels=document.querySelectorAll('.config-view');
  tabs.forEach(tab=>{
    const active=tab.dataset.configView===target;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  panels.forEach(panel => {
    const active=panel.id === (target === 'visualization' ? 'configVisualizationView' : 'configLocationsView');
    panel.classList.toggle('active', active);
  });
  if(configModalTitle){
    configModalTitle.textContent = target === 'visualization' ? 'Visualización' : 'Ubicaciones';
  }
}

function openConfigModal(view='locations'){
  if(!configModal) return;
  configModal.classList.add('open');
  configModal.setAttribute('aria-hidden','false');
  setConfigView(view);

  if(configLatInput) configLatInput.value=String(LAT.toFixed(6));
  if(configLonInput) configLonInput.value=String(LON.toFixed(6));
  if(configLocationNameInput) configLocationNameInput.value=LOCATION_NAME;
  if(configHorizonOffsetInput) configHorizonOffsetInput.value=HORIZON_360_PROFILE_OUTWARD_PX.toFixed(1);
  updateCurrentHorizonHint(PEAKFINDER_FILE);
  syncFavoriteLocations(FAVORITE_LOCATIONS);

  if(typeof L === 'undefined' || !configMapEl) return;
  if(!configMap){
    configMap=L.map(configMapEl).setView([LAT,LON],9);

    const streetLayer=L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
      maxZoom:19,
      attribution:'&copy; OpenStreetMap'
    });
    const satelliteLayer=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{
      maxZoom:19,
      attribution:'Tiles &copy; Esri'
    });

    configMapBaseLayers={
      'Mapa': streetLayer,
      'Satélite': satelliteLayer,
    };

    streetLayer.addTo(configMap);

    configMapLayerControl=L.control.layers(configMapBaseLayers,null,{collapsed:false});
    configMapLayerControl.addTo(configMap);

    configMarker=L.marker([LAT,LON]).addTo(configMap);
    configMap.on('click',e=>{
      const {lat,lng}=e.latlng;
      if(configLatInput) configLatInput.value=lat.toFixed(6);
      if(configLonInput) configLonInput.value=lng.toFixed(6);
      if(configMarker) configMarker.setLatLng([lat,lng]);
      if(configStatus) configStatus.textContent=`Coordenadas seleccionadas: ${lat.toFixed(6)}, ${lng.toFixed(6)}`;
    });
  }else{
    configMap.setView([LAT,LON],9);
    if(configMarker) configMarker.setLatLng([LAT,LON]);
  }
  setTimeout(()=>{ if(configMap) configMap.invalidateSize(); },120);
}

async function saveFavoriteLocation(){
  if(!configLatInput || !configLonInput || !saveFavoriteBtn) return;
  const lat=Number(configLatInput.value);
  const lon=Number(configLonInput.value);
  const horizonOffset=normalizeHorizonOffset(configHorizonOffsetInput ? configHorizonOffsetInput.value : HORIZON_360_PROFILE_OUTWARD_PX);
  const locationName=configLocationNameInput ? configLocationNameInput.value.trim() : '';

  if(!locationName){
    if(configStatus) configStatus.textContent='Indica un nombre para guardar la favorita.';
    return;
  }
  if(!Number.isFinite(lat) || lat<-90 || lat>90 || !Number.isFinite(lon) || lon<-180 || lon>180){
    if(configStatus) configStatus.textContent='Coordenadas inválidas. Revisa los rangos.';
    return;
  }

  const formData=new FormData();
  formData.append('action','save_favorite');
  formData.append('locationName',locationName);
  formData.append('lat',String(lat));
  formData.append('lon',String(lon));
  formData.append('currentHorizonSvg',PEAKFINDER_FILE);
  formData.append('horizonOffset',String(horizonOffset));
  if(configSvgFileInput && configSvgFileInput.files && configSvgFileInput.files[0]){
    formData.append('horizonSvg',configSvgFileInput.files[0]);
  }

  saveFavoriteBtn.disabled=true;
  if(configStatus) configStatus.textContent='Guardando favorita...';
  try{
    const response=await fetch('save_config.php',{method:'POST',body:formData});
    const data=await response.json();
    if(!response.ok || !data.ok) throw new Error(data && data.error ? data.error : 'No se pudo guardar la favorita');
    syncFavoriteLocations(data.config.favorites || FAVORITE_LOCATIONS);
    if(configStatus) configStatus.textContent=`Favorita guardada: ${locationName}`;
  }catch(error){
    if(configStatus) configStatus.textContent=`Error al guardar favorita: ${error.message}`;
  }finally{
    saveFavoriteBtn.disabled=false;
  }
}

function openSaveLocationNameDialog(){
  if(!saveLocationNameModal || !saveCurrentLocationNameInput) return;
  const suggestedName=String(LOCATION_NAME || configLocationNameInput?.value || 'Ubicación').trim() || 'Ubicación';
  saveCurrentLocationNameInput.value=suggestedName;
  saveCurrentLocationNameInput.focus();
  saveCurrentLocationNameInput.select();
  saveLocationNameModal.classList.add('open');
  saveLocationNameModal.setAttribute('aria-hidden','false');
}

function closeSaveLocationNameDialog(){
  if(!saveLocationNameModal) return;
  saveLocationNameModal.classList.remove('open');
  saveLocationNameModal.setAttribute('aria-hidden','true');
}

async function saveCurrentLocationAsFavorite(){
  if(!saveCurrentLocationNameInput) return;
  const suggestedName=String(LOCATION_NAME || configLocationNameInput?.value || 'Ubicación').trim() || 'Ubicación';
  const locationName=String(saveCurrentLocationNameInput.value || suggestedName).trim() || suggestedName;

  closeSaveLocationNameDialog();

  const formData=new FormData();
  formData.append('action','save_favorite');
  formData.append('locationName',locationName);
  formData.append('lat',String(LAT));
  formData.append('lon',String(LON));
  formData.append('currentHorizonSvg',PEAKFINDER_FILE);
  formData.append('horizonOffset',String(normalizeHorizonOffset(HORIZON_360_PROFILE_OUTWARD_PX)));

  if(configStatus) configStatus.textContent='Guardando ubicación actual...';
  try{
    const response=await fetch('save_config.php',{method:'POST',body:formData});
    const data=await response.json();
    if(!response.ok || !data.ok) throw new Error(data && data.error ? data.error : 'No se pudo guardar la ubicación actual');
    syncFavoriteLocations(data.config.favorites || FAVORITE_LOCATIONS);
    if(configLocationNameInput) configLocationNameInput.value=locationName;
    if(configStatus) configStatus.textContent=`Ubicación guardada: ${locationName}`;
  }catch(error){
    if(configStatus) configStatus.textContent=`Error al guardar ubicación: ${error.message}`;
  }
}

async function deleteFavoriteLocation(){
  if(!configFavoritesSelect || !deleteFavoriteBtn) return;
  if(!configFavoritesSelect.value){
    if(configStatus) configStatus.textContent='Selecciona una favorita para eliminar.';
    return;
  }

  let favorite;
  try{
    favorite=JSON.parse(configFavoritesSelect.value);
  }catch(error){
    if(configStatus) configStatus.textContent='La favorita seleccionada no es válida.';
    return;
  }

  const locationName=String(favorite.locationName || '').trim();
  if(!locationName){
    if(configStatus) configStatus.textContent='No se pudo identificar la favorita a eliminar.';
    return;
  }

  if(!window.confirm(`¿Seguro que quieres eliminar la favorita "${locationName}"?`)){
    return;
  }

  const formData=new FormData();
  formData.append('action','delete_favorite');
  formData.append('locationName',locationName);

  deleteFavoriteBtn.disabled=true;
  if(configStatus) configStatus.textContent='Eliminando favorita...';
  try{
    const response=await fetch('save_config.php',{method:'POST',body:formData});
    const data=await response.json();
    if(!response.ok || !data.ok) throw new Error(data && data.error ? data.error : 'No se pudo eliminar la favorita');

    syncFavoriteLocations(data.config.favorites || []);
    if(configFavoritesSelect) configFavoritesSelect.value='';
    if(configStatus) configStatus.textContent=`Favorita eliminada: ${locationName}`;
  }catch(error){
    if(configStatus) configStatus.textContent=`Error al eliminar favorita: ${error.message}`;
  }finally{
    deleteFavoriteBtn.disabled=false;
  }
}

function closeConfigModal(){
  if(!configModal) return;
  configModal.classList.remove('open');
  configModal.setAttribute('aria-hidden','true');
  closeConfigActionMenu();
}

function toggleConfigActionMenu(forceState){
  if(!configActionMenu || !headerConfigBtn) return;
  const nextState=typeof forceState === 'boolean' ? forceState : !configActionMenu.classList.contains('open');
  configActionMenu.classList.toggle('open', nextState);
  configActionMenu.setAttribute('aria-hidden', nextState ? 'false' : 'true');
}

function closeConfigActionMenu(){
  if(!configActionMenu) return;
  configActionMenu.classList.remove('open');
  configActionMenu.setAttribute('aria-hidden','true');
}

async function searchAddressAndMoveMap(){
  const sourceInput=configAddressSearchInput;
  if(!sourceInput) return;
  const q=sourceInput.value.trim();
  if(!q){
    if(configStatus) configStatus.textContent='Escribe una dirección para buscar.';
    return;
  }

  if(configStatus) configStatus.textContent='Buscando dirección...';
  try{
    const url=`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(q)}`;
    const response=await fetch(url,{headers:{'Accept':'application/json'}});
    const data=await response.json();
    if(!Array.isArray(data) || !data.length) throw new Error('No se encontraron resultados');

    const hit=data[0];
    const lat=Number(hit.lat);
    const lon=Number(hit.lon);
    if(!Number.isFinite(lat) || !Number.isFinite(lon)) throw new Error('Resultado inválido');

    if(configLatInput) configLatInput.value=lat.toFixed(6);
    if(configLonInput) configLonInput.value=lon.toFixed(6);
    if(configLocationNameInput && !configLocationNameInput.value.trim()){
      configLocationNameInput.value=String(q).slice(0,80);
    }

    if(configMap){
      configMap.setView([lat,lon],13);
      if(configMarker) configMarker.setLatLng([lat,lon]);
    }
    if(configStatus) configStatus.textContent=`Dirección encontrada: ${lat.toFixed(6)}, ${lon.toFixed(6)}`;
  }catch(error){
    if(configStatus) configStatus.textContent=`No se pudo geolocalizar la dirección: ${error.message}`;
  }
}

async function searchAddressInHeader(){
  if(!headerAddressSearchInput) return;
  const q=headerAddressSearchInput.value.trim();
  if(!q){
    headerAddressSearchInput.focus();
    return;
  }

  headerAddressSearchInput.disabled=true;
  try{
    const url=`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(q)}`;
    const response=await fetch(url,{headers:{'Accept':'application/json'}});
    const data=await response.json();
    if(!Array.isArray(data) || !data.length) throw new Error('No se encontraron resultados');

    const hit=data[0];
    const lat=Number(hit.lat);
    const lon=Number(hit.lon);
    if(!Number.isFinite(lat) || !Number.isFinite(lon)) throw new Error('Resultado inválido');

    const nextName=String(q).slice(0,80);
    const applied=applyLocationSelection(lat,lon,nextName);
    if(!applied) throw new Error('Coordenadas inválidas');
    headerAddressSearchInput.value='';
  }catch(error){
    headerAddressSearchInput.focus();
    headerAddressSearchInput.setAttribute('placeholder', `No se pudo buscar: ${error.message}`);
  }finally{
    headerAddressSearchInput.disabled=false;
  }
}

async function saveConfiguration(){
  if(!configLatInput || !configLonInput || !saveConfigBtn) return;
  const lat=Number(configLatInput.value);
  const lon=Number(configLonInput.value);
  const horizonOffset=normalizeHorizonOffset(configHorizonOffsetInput ? configHorizonOffsetInput.value : HORIZON_360_PROFILE_OUTWARD_PX);
  const locationName=configLocationNameInput ? configLocationNameInput.value.trim() : LOCATION_NAME;
  const visualizationSettings={
    gcMarkers: !!visState.gcMarkers,
    sunMarkers: !!visState.sunMarkers,
    sunPath: !!visState.sunPath,
    moonMarkers: !!visState.moonMarkers,
    moonPath: !!visState.moonPath,
    vlMarkers: !!visState.vlMarkers,
    mwPath: !!visState.mwPath,
    mwImage: !!visState.mwImage,
    autoSpeed: !!visState.autoSpeed,
  };

  if(!Number.isFinite(lat) || lat<-90 || lat>90 || !Number.isFinite(lon) || lon<-180 || lon>180){
    if(configStatus) configStatus.textContent='Coordenadas inválidas. Revisa los rangos.';
    return;
  }

  const formData=new FormData();
  formData.append('locationName',locationName || 'A Coruña');
  formData.append('lat',String(lat));
  formData.append('lon',String(lon));
  formData.append('currentHorizonSvg',PEAKFINDER_FILE);
  formData.append('horizonOffset',String(horizonOffset));
  formData.append('focalPreset',FOCAL_PRESET);
  formData.append('visualizationSettings',JSON.stringify(visualizationSettings));
  if(configSvgFileInput && configSvgFileInput.files && configSvgFileInput.files[0]){
    formData.append('horizonSvg',configSvgFileInput.files[0]);
  }

  saveConfigBtn.disabled=true;
  if(configStatus) configStatus.textContent='Guardando configuración...';
  try{
    const response=await fetch('save_config.php',{method:'POST',body:formData});
    const data=await response.json();
    if(!response.ok || !data.ok){
      throw new Error(data && data.error ? data.error : 'No se pudo guardar');
    }

    LAT=Number(data.config.lat);
    LON=Number(data.config.lon);
    LOCATION_NAME=String(data.config.locationName || LOCATION_NAME);
    PEAKFINDER_FILE=String(data.config.horizonSvg || PEAKFINDER_FILE);
    HORIZON_360_PROFILE_OUTWARD_PX=normalizeHorizonOffset(data.config.horizonOffset ?? HORIZON_360_PROFILE_OUTWARD_PX);
    if(configHorizonOffsetInput) configHorizonOffsetInput.value=HORIZON_360_PROFILE_OUTWARD_PX.toFixed(1);
    terrainOverrideLocation=null;
    setTerrainBaseLocation(LAT,LON,LOCATION_NAME);
    updateCurrentHorizonHint(PEAKFINDER_FILE);
    FOCAL_PRESET=normalizeFocalPreset(String(data.config.focalPreset || FOCAL_PRESET));
    syncFocalPresetSelects(FOCAL_PRESET);
    ensureValidCoordinates();
    if(window.ASTRO_DATA){
      window.ASTRO_DATA.locationName=LOCATION_NAME;
      window.ASTRO_DATA.lat=LAT;
      window.ASTRO_DATA.lon=LON;
      window.ASTRO_DATA.horizonSvg=PEAKFINDER_FILE;
      window.ASTRO_DATA.horizonOffset=HORIZON_360_PROFILE_OUTWARD_PX;
      window.ASTRO_DATA.focalPreset=FOCAL_PRESET;
      window.ASTRO_DATA.visualizationSettings=data.config.visualizationSettings || visualizationSettings;
    }
    if(data.config && data.config.visualizationSettings){
      Object.assign(visState,data.config.visualizationSettings);
      localStorage.setItem('chartVisibility',JSON.stringify(visState));
    }
    updateTerrainView();

    if(configStatus) configStatus.textContent='Configuración guardada. Recargando cálculos...';
    const reloadUrl=new URL(window.location.href);
    reloadUrl.searchParams.delete('lat');
    reloadUrl.searchParams.delete('lon');
    reloadUrl.searchParams.delete('loc');
    if(window.ASTRO_DATA?.date) reloadUrl.searchParams.set('date',String(window.ASTRO_DATA.date));
    if(slider){
      const t=Math.round(Number(slider.value)-1440);
      reloadUrl.searchParams.set('t',String(t));
    }
    window.location.href=reloadUrl.toString();
  }catch(error){
    if(configStatus) configStatus.textContent=`Error al guardar: ${error.message}`;
  }finally{
    saveConfigBtn.disabled=false;
  }
}

function getObjectEquatorialPosition(object,dateObj){
  if(object && object.body){
    return planetEq(object.body,dateObj) || {ra:object.ra, dec:object.dec};
  }
  return {ra:object.ra, dec:object.dec};
}

function dateKeyForPosition(dateObj){
  const pad = value => String(value).padStart(2,'0');
  return `${dateObj.getFullYear()}-${pad(dateObj.getMonth()+1)}-${pad(dateObj.getDate())} ${pad(dateObj.getHours())}:${pad(dateObj.getMinutes())}`;
}

function getStoredBodyAltAz(body,dateObj){
  const bodyPositions=window.ASTRO_DATA?.bodyPositions?.positions || window.ASTRO_DATA?.bodyPositions;
  if(!bodyPositions) return null;
  const sample=bodyPositions[dateKeyForPosition(dateObj)]?.[body];
  if(!Array.isArray(sample) || sample.length < 2) return null;
  const alt=Number(sample[0]);
  const az=Number(sample[1]);
  if(!Number.isFinite(alt) || !Number.isFinite(az)) return null;
  return {alt, az};
}

function eqToObjectPosition(object,dateObj){
  const aa = object && object.body ? (getStoredBodyAltAz(object.body,dateObj) || eqToAltAz(getObjectEquatorialPosition(object,dateObj).ra,getObjectEquatorialPosition(object,dateObj).dec,dateObj)) : eqToAltAz(getObjectEquatorialPosition(object,dateObj).ra,getObjectEquatorialPosition(object,dateObj).dec,dateObj);
  const eq = object && object.body && getStoredBodyAltAz(object.body,dateObj) ? getObjectEquatorialPosition(object,dateObj) : getObjectEquatorialPosition(object,dateObj);
  return {eq, aa, panorama:projectPanorama(aa.az,aa.alt), sky:project360(aa.az,aa.alt)};
}

function isLayerEnabled(category){
  return layerState[category] !== false;
}

function categoryLabel(category){
  if(category==='planets') return 'Planeta';
  if(category==='constellations') return 'Constelación';
  return 'Deep-sky';
}

function objectMatchesQuery(object, query){
  if(!query) return true;
  const value=query.toLowerCase();
  return [object.id, object.label, object.category].some(part => String(part).toLowerCase().includes(value));
}

function renderObjectResults(objects, dateObj){
  if(!objectResults) return;
  objectResults.innerHTML = objects.map(object => {
    const pos = object.kind === 'point' ? eqToObjectPosition(object, dateObj) : null;
    const meta = object.kind === 'point'
      ? `${Math.max(0, pos.aa.alt).toFixed(0)}° alt · ${Math.round(pos.aa.az)}° az`
      : `${object.stars.length} estrellas`;
    const active = object.id === selectedObjectId ? ' active' : '';
    return `<button type="button" class="object-card${active}" data-object="${object.id}"><span><strong>${object.label}</strong><span>${categoryLabel(object.category)}</span></span><span class="meta">${meta}</span></button>`;
  }).join('') || '<div class="object-detail">No hay coincidencias.</div>';
}

function renderObjectDetail(object, dateObj){
  if(!objectDetail) return;
  if(!object){
    objectDetail.textContent='Selecciona un objeto para centrarlo y ver sus datos.';
    return;
  }
  if(object.kind === 'point'){
    const pos=eqToObjectPosition(object, dateObj);
    objectDetail.innerHTML = `<strong>${object.label}</strong><br>${categoryLabel(object.category)}<br>Alt ${Math.max(0, pos.aa.alt).toFixed(1)}° · Az ${Math.round(pos.aa.az)}° · Mag ${object.magnitude}`;
    return;
  }
  objectDetail.innerHTML = `<strong>${object.label}</strong><br>${categoryLabel(object.category)}<br>${object.stars.length} estrellas de referencia`;
}

function renderObjectLayers(dateObj){
  if(!objectLayer360 || !objectLayerPanorama) return;

  const query = objectSearch ? objectSearch.value.trim() : '';
  const visibleObjects = objectCatalog.filter(object => isLayerEnabled(object.category) && objectMatchesQuery(object, query));
  const selectedObject = objectCatalog.find(object => object.id === selectedObjectId) || null;
  const selectedObjectVisible = selectedObject && isLayerEnabled(selectedObject.category) ? selectedObject : null;

  if(objectResults) renderObjectResults(visibleObjects, dateObj);
  renderObjectDetail(selectedObjectVisible, dateObj);

  const selectedState = new Map();
  const addPoint = (object, pos, kindClass) => {
    if(!pos.visible) return '';
    const selected = object.id === selectedObjectId ? ' selected' : '';
    const labelX = kindClass === 'point' ? pos.x + 12 : pos.x + 10;
    const labelY = kindClass === 'point' ? pos.y - 8 : pos.y - 10;
    const radius = object.id === selectedObjectId ? 8 : 5;
    const labelClass = object.id === selectedObjectId ? 'object-label selected' : 'object-label';
    return `<g class="object-${kindClass} ${kindClass === 'point' ? 'planet-m' : 'constellation-m'}${selected}" data-object="${object.id}" style="color:currentColor"><circle cx="${pos.x.toFixed(1)}" cy="${pos.y.toFixed(1)}" r="${radius}" fill="currentColor"/><text class="${labelClass}" x="${labelX.toFixed(1)}" y="${labelY.toFixed(1)}">${object.label}</text></g>`;
  };

  const buildVisibleSegments = (positions, maxGap) => {
    const segments=[];
    let current=[];
    positions.forEach(pos => {
      if(!pos.visible){
        if(current.length > 1) segments.push(current);
        current=[];
        return;
      }
      if(current.length){
        const prev=current[current.length-1];
        if(Math.hypot(pos.x-prev.x, pos.y-prev.y) > maxGap){
          if(current.length > 1) segments.push(current);
          current=[];
        }
      }
      current.push(pos);
    });
    if(current.length > 1) segments.push(current);
    return segments;
  };

  const addConstellation = (object, points) => {
    const panSegments = buildVisibleSegments(points.map(point => point.pan), 140);
    const skySegments = buildVisibleSegments(points.map(point => point.sky), 120);
    if(!panSegments.length && !skySegments.length) return {pan:'', sky:''};
    const selected = object.id === selectedObjectId ? ' selected' : '';
    const panPolylines = panSegments.map(segment => `<polyline points="${segment.map(point => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(' ')}" stroke="currentColor"/>`).join('');
    const skyPolylines = skySegments.map(segment => `<polyline points="${segment.map(point => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(' ')}" stroke="currentColor"/>`).join('');
    const panLabelPoint = panSegments[0] ? panSegments[0][0] : null;
    const skyLabelPoint = skySegments[0] ? skySegments[0][0] : null;
    return {
      pan: panPolylines ? `<g class="object-constellation constellation-m${selected}" data-object="${object.id}" style="color:currentColor">${panPolylines}${panLabelPoint ? `<text class="object-label${selected ? ' selected' : ''}" x="${panLabelPoint.x.toFixed(1)}" y="${(panLabelPoint.y - 12).toFixed(1)}">${object.label}</text>` : ''}</g>` : '',
      sky: skyPolylines ? `<g class="object-constellation constellation-m${selected}" data-object="${object.id}" style="color:currentColor">${skyPolylines}${skyLabelPoint ? `<text class="object-label${selected ? ' selected' : ''}" x="${skyLabelPoint.x.toFixed(1)}" y="${(skyLabelPoint.y - 12).toFixed(1)}">${object.label}</text>` : ''}</g>` : ''
    };
  };

  const panoramaParts=[];
  const skyParts=[];

  objectCatalog.forEach(object => {
    if(!isLayerEnabled(object.category)) return;
    if(object.kind === 'point'){
      const pos = eqToObjectPosition(object, dateObj);
      panoramaParts.push(addPoint(object, pos.panorama, 'point'));
      skyParts.push(addPoint(object, pos.sky, 'point'));
      if(object.id === selectedObjectId) selectedState.set(object.id, pos);
      return;
    }

    const points = object.stars.map(star => {
      const aa = eqToAltAz(star.ra, star.dec, dateObj);
      return {pan: projectPanorama(aa.az, aa.alt), sky: project360(aa.az, aa.alt)};
    });
    const constellation = addConstellation(object, points);
    if(constellation.pan) panoramaParts.push(constellation.pan);
    if(constellation.sky) skyParts.push(constellation.sky);
  });

  objectLayerPanorama.innerHTML = panoramaParts.join('');
  objectLayer360.innerHTML = skyParts.join('');

  if(objectResults){
    objectResults.querySelectorAll('[data-object]').forEach(button => {
      button.classList.toggle('active', button.dataset.object === selectedObjectId);
      button.addEventListener('click', () => selectObject(button.dataset.object, true));
    });
  }
}

function selectObject(objectId, focusPanorama=false){
  selectedObjectId = objectId;
  const object = objectCatalog.find(item => item.id === objectId);
  const dateObj = dateForSliderMinutes(Number(slider.value));
  if(object && focusPanorama && object.kind === 'point'){
    const pos = eqToObjectPosition(object, dateObj);
    if(pos.panorama.visible){
      panCenterAz = norm360(pos.panorama.az);
    }
  }
  updateSky();
}


function dateForTimeLabel(hhmm, preferNextDay=false){
  if(!hhmm || hhmm==='—') return null;
  const m=String(hhmm).match(/(\d{2}):(\d{2})/);
  if(!m) return null;
  const baseDate=(window.ASTRO_DATA&&window.ASTRO_DATA.date)?window.ASTRO_DATA.date:new Date().toISOString().slice(0,10);
  const [y,mo,d]=baseDate.split('-').map(Number);
  const h=Number(m[1]), mi=Number(m[2]);
  const dayOffset=preferNextDay || h<12 ? 1 : 0;
  return new Date(y,mo-1,d+dayOffset,h,mi,0);
}

function timeLabelToSliderValue(hhmm){
  if(!hhmm || hhmm==='—') return null;
  const m=String(hhmm).match(/(\d{2}):(\d{2})/);
  if(!m) return null;
  const h=Number(m[1]), mi=Number(m[2]);
  const mins=h*60+mi;
  return h<12 ? 1440+mins : mins;
}

const SKY_NIGHT_BG="radial-gradient(circle at center, rgba(2,7,15,.02), rgba(2,7,15,.30) 70%, rgba(0,0,0,.72) 100%), url('cielo360.png')";
const SKY_DAY_BG="radial-gradient(120% 100% at 50% 100%, rgba(255,255,255,.20) 0%, rgba(171,211,243,.14) 38%, rgba(112,174,220,.10) 62%, rgba(72,146,199,.18) 100%), radial-gradient(14% 9% at 18% 28%, rgba(255,255,255,.72) 0%, rgba(255,255,255,.20) 58%, rgba(255,255,255,0) 100%), radial-gradient(16% 10% at 44% 32%, rgba(255,255,255,.70) 0%, rgba(255,255,255,.18) 60%, rgba(255,255,255,0) 100%), radial-gradient(15% 9% at 70% 24%, rgba(255,255,255,.66) 0%, rgba(255,255,255,.16) 58%, rgba(255,255,255,0) 100%), radial-gradient(13% 8% at 82% 40%, rgba(255,255,255,.60) 0%, rgba(255,255,255,.14) 62%, rgba(255,255,255,0) 100%), linear-gradient(180deg, #69a9d8 0%, #74b7e3 48%, #9cd0ef 100%)";
const SKY_PANORAMA_NIGHT_BG=SKY_NIGHT_BG;

function updateSky360Background(val,sunAlt){
  const skyBg360=document.getElementById('skyBg360');
  if(!skyBg360 && !skyPhoto) return;

  const astro=window.ASTRO_DATA||{};
  const sunriseValue=timeLabelToSliderValue(astro.sunrise);
  const sunsetValue=timeLabelToSliderValue(astro.sunset);

  let isNight=sunAlt<=-0.833;
  if(sunriseValue!==null && sunsetValue!==null){
    if(sunsetValue<=sunriseValue){
      isNight=val>=sunsetValue && val<=sunriseValue;
    }else{
      isNight=val>=sunsetValue || val<=sunriseValue;
    }
  }

  const realSky=isNight && layerState.starField!==false;
  const dynamicBg=realSky ? dynamicNightSkyBackgrounds(sunAlt) : null;

  if(skyBg360){
    skyBg360.classList.toggle('sky-night',isNight);
    skyBg360.classList.toggle('sky-day',!isNight);
    skyBg360.style.setProperty('background-image',isNight ? (dynamicBg ? dynamicBg.dome : SKY_NIGHT_BG) : SKY_DAY_BG,'important');
  }
  if(skyPhoto){
    if(isNight && dynamicBg){
      skyPhoto.dataset.isNight='1';
      skyPhoto.style.setProperty('background-image',dynamicBg.panorama,'important');
      skyPhoto.style.setProperty('background-repeat','no-repeat','important');
      skyPhoto.style.setProperty('background-size','cover','important');
      skyPhoto.style.setProperty('background-position','center center','important');
    }else if(isNight){
      skyPhoto.dataset.isNight='1';
      skyPhoto.style.setProperty('background-image',SKY_PANORAMA_NIGHT_BG,'important');
      skyPhoto.style.setProperty('background-repeat','no-repeat','important');
      skyPhoto.style.setProperty('background-size','cover, 200% auto','important');
      skyPhoto.style.setProperty('background-position','center center, 50% center','important');
    }else{
      skyPhoto.dataset.isNight='0';
      skyPhoto.style.setProperty('background-image',SKY_DAY_BG,'important');
      skyPhoto.style.setProperty('background-repeat','no-repeat','important');
      skyPhoto.style.setProperty('background-size','cover','important');
      skyPhoto.style.setProperty('background-position','50% center','important');
    }
  }
  if(skyStars){
    skyStars.classList.remove('active');
  }
  return isNight;
}

// ---------------------------------------------------------------------------
// Cielo real: estrellas del catalogo (stars.js) en su posicion alt/az actual.
// ---------------------------------------------------------------------------

// Fondo nocturno que se oscurece con la altura del Sol (crepusculos civil,
// nautico y astronomico) en lugar de la imagen fija cielo360.png.
function dynamicNightSkyBackgrounds(sunAlt){
  // 0 = recien puesto el Sol, 1 = noche astronomica (Sol a -18 grados o menos)
  const k=Math.max(0,Math.min(1,(-0.833-sunAlt)/(18-0.833)));
  const mix=(a,b)=>a.map((v,i)=>Math.round(v+(b[i]-v)*k));
  const rgb=c=>`rgb(${c.join(',')})`;
  const zenith=mix([28,52,96],[2,4,10]);
  const mid=mix([52,84,136],[4,9,20]);
  const horizon=mix([118,128,150],[12,22,40]);
  return {
    dome:`radial-gradient(circle at center, ${rgb(zenith)} 0%, ${rgb(mid)} 55%, ${rgb(horizon)} 78%, #000 100%)`,
    panorama:`linear-gradient(180deg, ${rgb(zenith)} 0%, ${rgb(mid)} 50%, ${rgb(horizon)} 82%, ${rgb(horizon)} 100%)`,
  };
}

// Magnitud limite aproximada segun el brillo del cielo crepuscular.
function limitingMagnitude(sunAlt){
  if(sunAlt>-0.833) return -2;
  const k=Math.min(1,(-0.833-sunAlt)/(18-0.833));
  return -1.5+k*6.5;
}

function starColorFromBV(bv){
  if(bv<0) return '#b5ccff';
  if(bv<0.3) return '#dde7ff';
  if(bv<0.6) return '#fbfbff';
  if(bv<1.0) return '#fff0cf';
  if(bv<1.4) return '#ffd9a8';
  return '#ffc08a';
}

let starCatalogPrepared=null;
function getPreparedStarCatalog(){
  if(starCatalogPrepared) return starCatalogPrepared;
  const toEntry=(ra,dec)=>{
    const decRad=deg2rad(dec);
    return {ra, sinDec:Math.sin(decRad), cosDec:Math.cos(decRad)};
  };
  starCatalogPrepared={
    stars:(window.STAR_CATALOG||[]).map(([ra,dec,mag,bv])=>({...toEntry(ra,dec), mag, color:starColorFromBV(bv)})),
    names:(window.STAR_NAMES||[]).map(([ra,dec,name])=>({...toEntry(ra,dec), name})),
    lines:(window.CONSTELLATION_LINES||[]).map(segment=>segment.map(([ra,dec])=>toEntry(ra,dec))),
  };
  return starCatalogPrepared;
}

// Version rapida de eqToAltAz con LST y latitud precalculados.
function makeFastAltAz(dateObj){
  const lst=lstDeg(dateObj);
  const latRad=deg2rad(LAT);
  const sinLat=Math.sin(latRad), cosLat=Math.cos(latRad);
  return entry=>{
    const H=deg2rad(lst-entry.ra);
    const cosH=Math.cos(H);
    const sinAlt=sinLat*entry.sinDec + cosLat*entry.cosDec*cosH;
    const alt=Math.asin(Math.max(-1,Math.min(1,sinAlt)));
    const az=Math.atan2(-entry.cosDec*Math.sin(H), entry.sinDec*cosLat - sinLat*entry.cosDec*cosH);
    return {alt:rad2deg(alt), az:norm360(rad2deg(az))};
  };
}

function renderStarField(dateObj,sunAlt,isNight){
  const layer360=document.getElementById('starField360');
  const layerPan=document.getElementById('starFieldPanorama');
  if(!layer360 && !layerPan) return;
  const catalog=getPreparedStarCatalog();
  const limMag=limitingMagnitude(sunAlt);
  if(!isNight || layerState.starField===false || !catalog.stars.length || limMag<-1.4){
    if(layer360) layer360.innerHTML='';
    if(layerPan) layerPan.innerHTML='';
    return;
  }

  const altAz=makeFastAltAz(dateObj);
  const panProfile=getProjectionProfile().panorama;
  // Con focales largas el campo es menor: las estrellas se ven algo mayores.
  const panZoom=Math.max(1,Math.min(2.2,Math.sqrt(PAN_FOV/panProfile.hFov)));
  const panInView=p=>p.visible && p.x>-10 && p.x<1010 && p.y>-10 && p.y<530;
  const parts360=[], partsPan=[];

  // Lineas de constelaciones y nombres solo con la capa "Constelaciones" activa.
  if(layerState.constellations){
    catalog.lines.forEach(segment=>{
      let path360='', pathPan='', prev360=null, prevPan=null;
      segment.forEach(entry=>{
        const aa=altAz(entry);
        const s=project360(aa.az,aa.alt);
        if(s.visible){
          const cmd=prev360 && !isDomeZenithJump(prev360,s) ? 'L' : 'M';
          path360+=`${cmd}${s.x.toFixed(1)},${s.y.toFixed(1)}`;
        }
        prev360=s.visible ? s : null;
        const p=projectPanorama(aa.az,aa.alt);
        if(p.visible && prevPan && Math.abs(p.x-prevPan.x)<300){
          pathPan+=`L${p.x.toFixed(1)},${p.y.toFixed(1)}`;
        }else if(p.visible){
          pathPan+=`M${p.x.toFixed(1)},${p.y.toFixed(1)}`;
        }
        prevPan=p.visible ? p : null;
      });
      if(path360.includes('L')) parts360.push(`<path class="const-line" d="${path360}"/>`);
      if(pathPan.includes('L')) partsPan.push(`<path class="const-line" d="${pathPan}"/>`);
    });
  }

  catalog.stars.forEach(star=>{
    const aa=altAz(star);
    if(aa.alt<=0) return;
    // Extincion atmosferica aproximada cerca del horizonte.
    const extinction=0.2/Math.max(0.06,Math.sin(deg2rad(aa.alt)))-0.2;
    const mag=star.mag+extinction;
    if(mag>limMag) return;
    const opacity=Math.max(0.25,Math.min(1,(limMag-mag)/2+0.35));
    const r=Math.max(0.55,2.7-0.42*mag);
    const halo=mag<1.2;

    const s=project360(aa.az,aa.alt);
    if(s.visible){
      if(halo) parts360.push(`<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="${(r*2.4).toFixed(2)}" fill="${star.color}" opacity="${(opacity*0.18).toFixed(2)}"/>`);
      parts360.push(`<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="${r.toFixed(2)}" fill="${star.color}" opacity="${opacity.toFixed(2)}"/>`);
    }
    const p=projectPanorama(aa.az,aa.alt);
    if(panInView(p)){
      const rp=r*1.15*panZoom;
      if(halo) partsPan.push(`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(rp*2.4).toFixed(2)}" fill="${star.color}" opacity="${(opacity*0.18).toFixed(2)}"/>`);
      partsPan.push(`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${rp.toFixed(2)}" fill="${star.color}" opacity="${opacity.toFixed(2)}"/>`);
    }
  });

  if(layerState.constellations && limMag>1.5){
    catalog.names.forEach(entry=>{
      const aa=altAz(entry);
      if(aa.alt<=2) return;
      const s=project360(aa.az,aa.alt);
      if(s.visible) parts360.push(`<text class="star-name" x="${(s.x+5).toFixed(1)}" y="${(s.y-5).toFixed(1)}">${entry.name}</text>`);
      const p=projectPanorama(aa.az,aa.alt);
      if(panInView(p)) partsPan.push(`<text class="star-name" x="${(p.x+6).toFixed(1)}" y="${(p.y-6).toFixed(1)}">${entry.name}</text>`);
    });
  }

  if(layer360) layer360.innerHTML=parts360.join('');
  if(layerPan) layerPan.innerHTML=partsPan.join('');
}

// Imagen de la Via Lactea (milkyway.js): textura galactica proyectada en las
// vistas 360 y panoramica. Su brillo depende de la oscuridad del cielo
// (crepusculos) y de la Luna si esta sobre el horizonte.
function milkyWayImageIntensity(dateObj,sunAlt){
  const k=Math.max(0,Math.min(1,(-0.833-sunAlt)/(18-0.833)));
  let intensity=k*k;
  const illum=Math.max(0,Math.min(1,Number(window.ASTRO_DATA?.moonIllumination ?? 0)/100));
  if(intensity>0 && illum>0){
    const moonAA=bodyAltAz('moon',dateObj);
    if(moonAA.alt>-2){
      const moonHeight=Math.min(1,(moonAA.alt+2)/20);
      intensity*=1-0.8*illum*moonHeight;
    }
  }
  return intensity;
}

function renderMilkyWayImage(dateObj,sunAlt,isNight){
  if(!window.MilkyWayImage) return;
  const visible=!!(isNight && layerState.starField!==false && visState.mwImage);
  const intensity=visible ? milkyWayImageIntensity(dateObj,sunAlt) : 0;
  const lst=lstDeg(dateObj);
  const pan=getProjectionProfile().panorama;
  window.MilkyWayImage.render('panorama',{
    visible, intensity, lat:LAT, lst,
    mapping:{type:'panorama', centerAz:panCenterAz, hFov:pan.hFov, yScale:pan.yScale, pitch:panPitchDeg},
  });
  window.MilkyWayImage.render('360',{
    visible, intensity, lat:LAT, lst,
    mapping:{type:'dome', cx:320, cy:320, R:SKY_360_HORIZON_RADIUS},
  });
}

function updateTimelineLabelPositions(){
  if(!timelineEventLabels || !timelineEventLabels.length || !slider) return;
  const min=Number(slider.min);
  const max=Number(slider.max);
  if(!Number.isFinite(min) || !Number.isFinite(max) || max<=min) return;

  const labelsContainer=timelineEventLabels[0].parentElement;
  const bar=labelsContainer ? labelsContainer.nextElementSibling : null;
  const labelsRect=labelsContainer?.getBoundingClientRect();
  const barRect=bar?.getBoundingClientRect();
  if(!labelsContainer || !labelsRect?.width || !barRect?.width) return;

  const trackStart=barRect.left-labelsRect.left;
  const trackWidth=barRect.width;
  const positionedLabels=[];
  timelineEventLabels.forEach(label=>{
    const timeLabel=String(label.dataset.time || '').trim();
    const sliderValue=timeLabelToSliderValue(timeLabel);
    if(sliderValue===null) return;
    const t=Math.max(0,Math.min(1,(sliderValue-min)/(max-min)));
    const shiftPct=Number(label.dataset.shift || 0);
    const center=trackStart+(t*trackWidth)+(shiftPct/100*trackWidth);
    label.style.left='0px';
    label.style.top='0px';
    label.style.transform='none';
    label.style.textAlign='center';
    const labelWidth=label.offsetWidth;
    const left=Math.max(0,Math.min(labelsRect.width-labelWidth,center-labelWidth/2));
    positionedLabels.push({label,center,left,right:left+labelWidth});
  });

  positionedLabels.sort((a,b)=>a.center-b.center);
  const laneRightEdges=[];
  const labelGap=8;
  const laneHeight=24;
  positionedLabels.forEach(item=>{
    let lane=laneRightEdges.findIndex(rightEdge=>item.left>=rightEdge+labelGap);
    if(lane===-1){
      lane=laneRightEdges.length;
      laneRightEdges.push(item.right);
    }else{
      laneRightEdges[lane]=item.right;
    }
    item.label.style.left=`${item.left.toFixed(1)}px`;
    item.label.style.top=`${lane*laneHeight}px`;
    if(item.center<=item.left) item.label.style.textAlign='left';
    else if(item.center>=item.right) item.label.style.textAlign='right';
  });

  if(laneRightEdges.length>1){
    labelsContainer.style.height=`${Math.max(50,laneRightEdges.length*laneHeight)}px`;
    bar.style.marginTop='0px';
  }else{
    labelsContainer.style.height='';
    bar.style.marginTop='';
  }

  timelineHourLabels.forEach((label,index)=>{
    const sliderValue=timeLabelToSliderValue(label.dataset.time);
    if(sliderValue===null) return;
    const positionPct=Math.max(0,Math.min(100,((sliderValue-min)/(max-min))*100));
    label.style.left=`${positionPct.toFixed(2)}%`;
    label.style.transform=index===0 ? 'translateX(0)' : index===timelineHourLabels.length-1 ? 'translateX(-100%)' : 'translateX(-50%)';
  });
}
window.addEventListener('resize',updateTimelineLabelPositions);

function updateTimelineSegments(){
  if(!dawnSeg || !slider) return;
  const min=Number(slider.min);
  const max=Number(slider.max);
  if(!Number.isFinite(min) || !Number.isFinite(max) || max<=min) return;

  const sunriseValue=timeLabelToSliderValue(window.ASTRO_DATA?.sunrise);
  if(sunriseValue===null){
    dawnSeg.style.left='';
    dawnSeg.style.right='0%';
    dawnSeg.style.width='9%';
    return;
  }

  const clampedStart=Math.max(min,Math.min(max,sunriseValue));
  const startPct=((clampedStart-min)/(max-min))*100;
  const widthPct=Math.max(0,100-startPct);

  dawnSeg.style.right='auto';
  dawnSeg.style.left=`${startPct.toFixed(2)}%`;
  dawnSeg.style.width=`${widthPct.toFixed(2)}%`;
}

function sunEq(dateObj){
  const jd=julianDate(dateObj);
  const n=jd-2451545.0;
  const L=norm360(280.460+0.9856474*n);
  const g=deg2rad(norm360(357.528+0.9856003*n));
  const lambda=deg2rad(norm360(L+1.915*Math.sin(g)+0.020*Math.sin(2*g)));
  const eps=deg2rad(23.439-0.0000004*n);
  const ra=norm360(rad2deg(Math.atan2(Math.cos(eps)*Math.sin(lambda),Math.cos(lambda))));
  const dec=rad2deg(Math.asin(Math.sin(eps)*Math.sin(lambda)));
  return {ra,dec};
}

function moonEqApprox(dateObj){
  const jd=julianDate(dateObj);
  const d=jd-2451543.5;
  const N=deg2rad(norm360(125.1228-0.0529538083*d));
  const i=deg2rad(5.1454);
  const w=deg2rad(norm360(318.0634+0.1643573223*d));
  const a=60.2666;
  const e=0.054900;
  const M=deg2rad(norm360(115.3654+13.0649929509*d));
  const E=M+e*Math.sin(M)*(1+e*Math.cos(M));
  const xv=a*(Math.cos(E)-e);
  const yv=a*Math.sqrt(1-e*e)*Math.sin(E);
  const v=Math.atan2(yv,xv);
  const r=Math.sqrt(xv*xv+yv*yv);
  const xh=r*(Math.cos(N)*Math.cos(v+w)-Math.sin(N)*Math.sin(v+w)*Math.cos(i));
  const yh=r*(Math.sin(N)*Math.cos(v+w)+Math.cos(N)*Math.sin(v+w)*Math.cos(i));
  const zh=r*(Math.sin(v+w)*Math.sin(i));
  const ecl=deg2rad(23.4393-3.563e-7*d);
  const xe=xh;
  const ye=yh*Math.cos(ecl)-zh*Math.sin(ecl);
  const ze=yh*Math.sin(ecl)+zh*Math.cos(ecl);
  return {ra:norm360(rad2deg(Math.atan2(ye,xe))), dec:rad2deg(Math.atan2(ze,Math.sqrt(xe*xe+ye*ye)))};
}

function bodyAltAz(body,dateObj){
  const stored=getStoredBodyAltAz(body,dateObj);
  if(stored) return stored;
  const eq=body==='sun'?sunEq(dateObj):moonEqApprox(dateObj);
  return eqToAltAz(eq.ra,eq.dec,dateObj);
}

function parseTimeLabelMinutes(hhmm){
  if(!hhmm || hhmm==='—') return null;
  const match=String(hhmm).match(/^(\d{2}):(\d{2})$/);
  if(!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

function getBodyPathSampleMinutes(body){
  const astro=window.ASTRO_DATA||{};
  const sampleMinutes=[];

  if(body==='sun'){
    for(let value=0; value<=1440; value+=10){
      sampleMinutes.push(value);
    }
    const sunriseMinutes=parseTimeLabelMinutes(astro.sunrise);
    const sunsetMinutes=parseTimeLabelMinutes(astro.sunset);
    return [...new Set(sampleMinutes.concat([sunriseMinutes, sunsetMinutes].filter(Number.isFinite)))].sort((a,b)=>a-b);
  }

  if(body==='moon'){
    let riseValue=timeLabelToSliderValue(astro.moonRise);
    let setValue=timeLabelToSliderValue(astro.moonSet);

    if(Number.isFinite(riseValue) && Number.isFinite(setValue)){
      if(setValue < riseValue) setValue += 1440;
      for(let value=riseValue; value<=setValue; value+=10){
        sampleMinutes.push(value);
      }
      return [...new Set(sampleMinutes.concat([riseValue, setValue]))].sort((a,b)=>a-b);
    }
  }

  const fallbackMin=0;
  const fallbackMax=1440;
  for(let value=fallbackMin; value<=fallbackMax; value+=10){
    sampleMinutes.push(value);
  }
  return sampleMinutes;
}

function buildBodyPath(body,dateObj){
  let panD='', skyD='', panOpen=false, skyOpen=false, prevPan=null, prevSky=null;
  const sampleMinutes=getBodyPathSampleMinutes(body);
  for(const sliderMinutes of sampleMinutes){
    const dt=dateForSliderMinutes(sliderMinutes);
    const aa=bodyAltAz(body,dt);
    const pan=projectPanorama(aa.az,aa.alt);
    if(pan.visible){
      const jump=prevPan && Math.hypot(pan.x-prevPan.x,pan.y-prevPan.y)>90;
      if(!panOpen || jump){panD+=`M ${pan.x.toFixed(1)} ${pan.y.toFixed(1)} `; panOpen=true;}
      else panD+=`L ${pan.x.toFixed(1)} ${pan.y.toFixed(1)} `;
      prevPan=pan;
    }else{panOpen=false; prevPan=null;}
    const sky=project360(aa.az,aa.alt);
    if(sky.visible){
      const jump=prevSky && (Math.hypot(sky.x-prevSky.x,sky.y-prevSky.y)>75 || isDomeZenithJump(prevSky,sky));
      if(!skyOpen || jump){skyD+=`M ${sky.x.toFixed(1)} ${sky.y.toFixed(1)} `; skyOpen=true;}
      else skyD+=`L ${sky.x.toFixed(1)} ${sky.y.toFixed(1)} `;
      prevSky=sky;
    }else{skyOpen=false; prevSky=null;}
  }
  return {panD,skyD};
}

function move360Marker(el,p){
  if(!el) return;
  setMarkerVisibility(el,p.visible);
  if(!p.visible) return;
  const circle=el.querySelector('circle');
  const text=el.querySelector('text');
  if(circle){circle.setAttribute('cx',p.x); circle.setAttribute('cy',p.y);}
  if(text){text.setAttribute('x',p.x+12); text.setAttribute('y',p.y-10);}
}

function placeEventMarker360(marker, az, timeLabel){
  if(!marker || !Number.isFinite(az)) return;
  const cx=320, cy=320, r=238;
  const a=deg2rad(az-90);
  const x=cx+r*Math.cos(a), y=cy+r*Math.sin(a);
  const x2=cx+(r-34)*Math.cos(a), y2=cy+(r-34)*Math.sin(a);
  const tx=cx+(r+42)*Math.cos(a), ty=cy+(r+42)*Math.sin(a);
  let anchor='end';
  if(x>cx) anchor='start';
  if(Math.abs(x-cx)<30) anchor='middle';

  const line=marker.querySelector('line');
  const circle=marker.querySelector('circle');
  const texts=marker.querySelectorAll('text');
  if(line){
    line.setAttribute('x1',x.toFixed(1));
    line.setAttribute('y1',y.toFixed(1));
    line.setAttribute('x2',x2.toFixed(1));
    line.setAttribute('y2',y2.toFixed(1));
  }
  if(circle){
    circle.setAttribute('cx',x.toFixed(1));
    circle.setAttribute('cy',y.toFixed(1));
  }
  if(texts[0]){
    texts[0].setAttribute('x',tx.toFixed(1));
    texts[0].setAttribute('y',ty.toFixed(1));
    texts[0].setAttribute('text-anchor',anchor);
  }
  if(texts[1]){
    texts[1].setAttribute('x',tx.toFixed(1));
    texts[1].setAttribute('y',(ty+16).toFixed(1));
    texts[1].setAttribute('text-anchor',anchor);
    texts[1].textContent=`${timeLabel} · Az ${Math.round(norm360(az))}°`;
  }
}

function estimateMilkyWayRiseAz(riseDate, fallbackAz){
  let best=null;
  let bestEast=null;
  for(let l=0;l<=360;l+=1){
    const eq=galToEq(l%360,0);
    const aa=eqToAltAz(eq.ra,eq.dec,riseDate);
    const candidate={az:aa.az, score:Math.abs(aa.alt), tie:Math.abs(signedAzDiff(aa.az,fallbackAz))};
    if(!best || candidate.score<best.score || (candidate.score===best.score && candidate.tie<best.tie)) best=candidate;
    if(aa.az>=60 && aa.az<=200){
      if(!bestEast || candidate.score<bestEast.score || (candidate.score===bestEast.score && candidate.tie<bestEast.tie)) bestEast=candidate;
    }
  }
  return bestEast ? bestEast.az : (best ? best.az : fallbackAz);
}

function estimateMilkyWayCrossAz(eventDate, fallbackAz){
  let best=null;
  for(let l=0;l<=360;l+=1){
    const eq=galToEq(l%360,0);
    const aa=eqToAltAz(eq.ra,eq.dec,eventDate);
    const candidate={az:aa.az, score:Math.abs(aa.alt), tie:Math.abs(signedAzDiff(aa.az,fallbackAz))};
    if(!best || candidate.score<best.score || (candidate.score===best.score && candidate.tie<best.tie)) best=candidate;
  }
  return best ? best.az : fallbackAz;
}

// Returns the OTHER galactic-plane horizon crossing (the "front" end, opposite to the known setAz)
function estimateMilkyWayFrontCrossAz(eventDate, knownAz){
  // Exclude candidates within 60° of the known crossing to find the opposite intersection
  let best=null;
  for(let l=0;l<=360;l+=1){
    const eq=galToEq(l%360,0);
    const aa=eqToAltAz(eq.ra,eq.dec,eventDate);
    if(Math.abs(signedAzDiff(aa.az,knownAz))<60) continue; // skip same crossing region
    const candidate={az:aa.az, score:Math.abs(aa.alt)};
    if(!best || candidate.score<best.score) best=candidate;
  }
  return best ? best.az : norm360(knownAz+180);
}

function buildGalacticPlane(dateObj){
  const panoramaVisible=[];
  const allVisible=[];
  let panD='', skyD='';
  let panOpen=false, skyOpen=false, prevPan=null, prevSky=null;

  for(let l=0;l<=360;l+=2){
    const eq=galToEq(l%360,0);
    const aa=eqToAltAz(eq.ra,eq.dec,dateObj);

    const s={l:l%360,alt:aa.alt,az:aa.az,...project360(aa.az,aa.alt)};
    if(s.visible){
      allVisible.push(s);
      const jump=prevSky && (Math.hypot(s.x-prevSky.x,s.y-prevSky.y)>75 || isDomeZenithJump(prevSky,s));
      if(!skyOpen || jump){skyD+=`M ${s.x.toFixed(1)} ${s.y.toFixed(1)} `; skyOpen=true;}
      else skyD+=`L ${s.x.toFixed(1)} ${s.y.toFixed(1)} `;
      prevSky=s;
    }else{skyOpen=false; prevSky=null;}

    const p={l:l%360,alt:aa.alt,az:aa.az,...projectPanorama(aa.az,aa.alt)};
    if(p.visible){
      panoramaVisible.push(p);
      const jump=prevPan && Math.hypot(p.x-prevPan.x,p.y-prevPan.y)>90;
      if(!panOpen || jump){panD+=`M ${p.x.toFixed(1)} ${p.y.toFixed(1)} `; panOpen=true;}
      else panD+=`L ${p.x.toFixed(1)} ${p.y.toFixed(1)} `;
      prevPan=p;
    }else{panOpen=false; prevPan=null;}
  }

  const visibleForStats=allVisible;
  if(visibleForStats.length<3){
    return {maxAlt:0,maxAz:180,inclination:0,markerX:500,markerY:430,markerVisible:false,panD:'',skyD:''};
  }

  const highest=visibleForStats.reduce((a,b)=>b.alt>a.alt?b:a,visibleForStats[0]);
  const markerSource=panoramaVisible.length>=3 ? panoramaVisible : [];

  let markerX=500, markerY=430, markerVisible=false, inclination=0;
  if(markerSource.length>=3){
    markerVisible=true;
    markerX=markerSource.reduce((s,p)=>s+p.x,0)/markerSource.length;
    markerY=markerSource.reduce((s,p)=>s+p.y,0)/markerSource.length;
    const centerIdx=markerSource.reduce((best,p,i)=>Math.abs(p.x-markerX)<Math.abs(markerSource[best].x-markerX)?i:best,0);
    const p1=markerSource[Math.max(0,centerIdx-3)];
    const p2=markerSource[Math.min(markerSource.length-1,centerIdx+3)];
    const dx=p2.x-p1.x, dy=p2.y-p1.y;
    inclination=Math.abs(rad2deg(Math.atan2(-dy,dx)));
    if(inclination>90) inclination=180-inclination;
  }

  return {maxAlt:highest.alt,maxAz:highest.az,inclination,markerX,markerY,markerVisible,panD,skyD};
}

function renderInclinationView(dateObj,gcAA){
  if(!inclinationSvg || !inclMwPath || !inclGcMarker) return;

  const astro=window.ASTRO_DATA||{};
  const gcRiseSliderValue=timeLabelToSliderValue(astro.gcRise);
  const gcSetSliderValue=timeLabelToSliderValue(astro.gcSet);
  const val=Number(slider.value);
  const beforeRise=gcRiseSliderValue!==null && val<gcRiseSliderValue;
  const afterSet=gcSetSliderValue!==null && val>=gcSetSliderValue;
  const gcVisibleNow=!(beforeRise || afterSet);
  const cameraAlt=gcAA.alt;
  const skyScale=getProjectionProfile().inclination.yScale;
  renderInclinationAltitudeAxis(cameraAlt,skyScale);
  
  // Buscar o crear el overlay de "No visible"
  let noVisibleOverlay=document.getElementById('inclNoVisibleOverlay');
  
  if(!gcVisibleNow){
    if(!noVisibleOverlay){
      noVisibleOverlay=document.createElementNS('http://www.w3.org/2000/svg','text');
      noVisibleOverlay.id='inclNoVisibleOverlay';
      noVisibleOverlay.setAttribute('x','160');
      noVisibleOverlay.setAttribute('y','240');
      noVisibleOverlay.setAttribute('text-anchor','middle');
      noVisibleOverlay.setAttribute('dominant-baseline','middle');
      noVisibleOverlay.setAttribute('style','font-size:24px;font-weight:900;fill:#888;paint-order:stroke;stroke:#06101d;stroke-width:3px');
      inclinationSvg.appendChild(noVisibleOverlay);
    }
    noVisibleOverlay.textContent=beforeRise?'No visible (antes)':'No visible (después)';
    noVisibleOverlay.style.display='block';
    inclMwPath.style.display='none';
    inclGcMarker.style.display='none';
    if(inclHorizon) inclHorizon.style.display='none';
    if(inclHorizonGlow) inclHorizonGlow.style.display='none';
    if(inclGround) inclGround.style.display='none';
    if(inclTiltLabel) inclTiltLabel.textContent='Inclinación: —';
    if(inclAimLabel) inclAimLabel.textContent='Apuntar cámara: — · Alt —°';
    if(inclHorizonLabel) inclHorizonLabel.textContent='Fuera de horario de visibilidad';
    return;
  }
  
  // Mostrar elementos cuando es visible
  if(noVisibleOverlay) noVisibleOverlay.style.display='none';
  inclMwPath.style.display='block';
  inclGcMarker.style.display='block';
  if(inclHorizon) inclHorizon.style.display='block';
  if(inclHorizonGlow) inclHorizonGlow.style.display='block';
  if(inclGround) inclGround.style.display='block';

  const width=320, height=480;
  const cx=160;
  const cy=height*0.5;
  const cameraAz=gcAA.az;
  const horizonY=height*0.85;
  const skyTopY=24;
  const profile=getProjectionProfile().inclination;
  const hFov=profile.hFov;
  const skyScaleView=profile.yScale;

  const project=(az,alt)=>{
    const dx=signedAzDiff(az,cameraAz)/(hFov/2);
    const clampedAlt=Math.max(-20,Math.min(90,alt));
    return {
      x:cx + dx*(width/2),
      y:cy - ((clampedAlt-cameraAlt)*skyScaleView)
    };
  };

  const getHorizonAltAtAz=(az)=>{
    if(!horizonAltitudes || horizonAltitudes.length<2) return 0;
    const n=horizonAltitudes.length;
    const pos=(norm360(az)/360)*(n-1);
    const i0=Math.floor(pos);
    const i1=(i0+1)%(n-1);
    const t=pos-i0;
    const a0=horizonAltitudes[i0];
    const a1=horizonAltitudes[i1];
    if(a0===null && a1===null) return 0;
    if(a0===null) return a1;
    if(a1===null) return a0;
    return a0 + (a1-a0)*t;
  };

  const baseHorizonY=horizonY;
  const horizonRelief=height*0.13;
  const horizonPoints=[];
  for(let x=0;x<=width;x+=4){
    const az=norm360(cameraAz + ((x-cx)/(width/2))*(hFov/2));
    const hAlt=Math.max(0,Math.min(25,getHorizonAltAtAz(az)));
    const y=baseHorizonY - (hAlt/25)*horizonRelief;
    horizonPoints.push({x,y});
  }
  if(horizonPoints[horizonPoints.length-1].x!==width){
    const az=norm360(cameraAz + ((width-cx)/(width/2))*(hFov/2));
    const hAlt=Math.max(0,Math.min(25,getHorizonAltAtAz(az)));
    const y=baseHorizonY - (hAlt/25)*horizonRelief;
    horizonPoints.push({x:width,y});
  }

  const horizonD=horizonPoints.map((p,i)=>`${i?'L':'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  if(inclHorizon) inclHorizon.setAttribute('d',horizonD);
  if(inclHorizonGlow){
    const glowTop=horizonPoints.map((p,i)=>`${i?'L':'M'}${p.x.toFixed(1)} ${(p.y-10).toFixed(1)}`).join(' ');
    const glowBottom=[...horizonPoints].reverse().map(p=>`L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    inclHorizonGlow.setAttribute('d',`${glowTop} ${glowBottom} Z`);
  }
  if(inclGround){
    const groundD=`${horizonD} L ${width} ${height} L 0 ${height} Z`;
    inclGround.setAttribute('d',groundD);
  }

  let path='';
  let open=false;
  let prev=null;
  const nearCenter=[];
  for(let l=0;l<=360;l+=2){
    const eq=galToEq(l%360,0);
    const aa=eqToAltAz(eq.ra,eq.dec,dateObj);
    const p=project(aa.az,aa.alt);
    const visible=p.x>=-30 && p.x<=350 && p.y>=-30 && p.y<=510;
    if(visible){
      const jump=prev && Math.hypot(p.x-prev.x,p.y-prev.y)>90;
      if(!open || jump){path += `M ${p.x.toFixed(1)} ${p.y.toFixed(1)} `; open=true;}
      else path += `L ${p.x.toFixed(1)} ${p.y.toFixed(1)} `;
      prev=p;
    }else{open=false; prev=null;}
    if(Math.abs(signedAzDiff(aa.az,cameraAz))<=10){
      nearCenter.push({x:p.x,y:p.y,az:aa.az,alt:aa.alt});
    }
  }
  inclMwPath.setAttribute('d',path);

  const gcPoint=project(gcAA.az,gcAA.alt);
  inclGcMarker.setAttribute('transform',`translate(${(gcPoint.x-cx).toFixed(1)}, ${(gcPoint.y-cy).toFixed(1)})`);

  let tiltDeg=0;
  if(nearCenter.length>=2){
    nearCenter.sort((a,b)=>a.x-b.x);
    const p1=nearCenter[0];
    const p2=nearCenter[nearCenter.length-1];
    const dx=p2.x-p1.x;
    const dy=p2.y-p1.y;
    tiltDeg=rad2deg(Math.atan2(-dy,dx));
    if(tiltDeg>90) tiltDeg-=180;
    if(tiltDeg<-90) tiltDeg+=180;
  }

  const cameraAzNorm=norm360(cameraAz);
  const cameraDir=directionName(cameraAzNorm);
  if(inclTiltLabel) inclTiltLabel.textContent=`Inclinación: ${Math.abs(tiltDeg).toFixed(1)}°`;
  
  // Mostrar direcciones cardinales posicionadas según su azimut real
  const cardinals=[{az:0,dir:'N'},{az:45,dir:'NE'},{az:90,dir:'E'},{az:135,dir:'SE'},{az:180,dir:'S'},{az:225,dir:'SO'},{az:270,dir:'O'},{az:315,dir:'NO'}];
  cardinals.forEach((c,i)=>{
    let label=document.getElementById('inclCardinal'+i);
    if(!label){
      label=document.createElementNS('http://www.w3.org/2000/svg','text');
      label.id='inclCardinal'+i;
      label.setAttribute('class','incl-text');
      label.setAttribute('text-anchor','middle');
      label.setAttribute('y','476');
      inclinationSvg.appendChild(label);
    }
    const p=project(c.az,0);
    const inView=p.x>=-20 && p.x<=340;
    label.style.display=inView?'block':'none';
    if(inView){
      label.textContent=c.dir;
      label.setAttribute('x',Math.max(16,Math.min(304,p.x)).toFixed(1));
    }
  });
  
  if(inclAimLabel) inclAimLabel.textContent=`Apuntar cámara: Az ${Math.round(cameraAzNorm)}° (${cameraDir}) · Alt ${Math.max(0,cameraAlt).toFixed(1)}°`;
  if(inclHorizonLabel) inclHorizonLabel.textContent='Horizonte (perfil SVG) · suelo = 15% inferior';
}

function setMarkerVisibility(el,visible){
  if(!el) return;
  el.style.display=visible?'':'none';
}

function movePanMarker(el,p,offsetX,offsetY){
  if(!el) return;
  setMarkerVisibility(el,p.visible);
  if(p.visible) el.setAttribute('transform',`translate(${p.x-offsetX}, ${p.y-offsetY})`);
}

function updateDirections360(){
  if(sky360Rotate) sky360Rotate.setAttribute('transform',`rotate(${-skyCenterAz},320,320)`);
  updateSatellite360Rotation();
  const dyn=document.getElementById('dynamicDirections360');
  if(dyn){
    const dirs=[
      {az:0,label:'N'},{az:45,label:'NE'},{az:90,label:'E'},{az:135,label:'SE'},
      {az:180,label:'S'},{az:225,label:'SO'},{az:270,label:'O'},{az:315,label:'NO'}
    ];
    const cx=320,cy=320,rL=258,rD=275;
    dyn.innerHTML=dirs.map(d=>{
      const a=deg2rad(d.az-skyCenterAz-90);
      const x=(cx+rL*Math.cos(a)).toFixed(1);
      const y=(cy+rL*Math.sin(a)).toFixed(1);
      const xd=(cx+rD*Math.cos(a)).toFixed(1);
      const yd=(cy+rD*Math.sin(a)).toFixed(1);
      return `<text class="dir" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle">${d.label}</text>`
            +`<text class="deg" x="${xd}" y="${yd}" text-anchor="middle" dominant-baseline="middle">${d.az}°</text>`;
    }).join('');
  }
  if(heading360){
    const topAz=norm360(skyCenterAz);
    heading360.textContent=`${directionName(topAz)} · ${Math.round(topAz)}°`;
  }
}

function updatePanoramaLabels(){
  const profile=getProjectionProfile().panorama;
  const left=norm360(panCenterAz-profile.hFov/2), center=norm360(panCenterAz), right=norm360(panCenterAz+profile.hFov/2);
  const fmt=az=>`${directionName(az)} ${Math.round(az)}°`;
  if(panLeftLabel) panLeftLabel.textContent=fmt(left);
  if(panCenterLabel) panCenterLabel.textContent=fmt(center);
  if(panRightLabel) panRightLabel.textContent=fmt(right);
  const dyn=document.getElementById('dynamicDirections');
  if(dyn){
    const dirs=[
      {az:0,label:'N'},{az:45,label:'NE'},{az:90,label:'E'},{az:135,label:'SE'},
      {az:180,label:'S'},{az:225,label:'SO'},{az:270,label:'O'},{az:315,label:'NO'},{az:360,label:'N'}
    ];
    dyn.innerHTML=dirs.map(d=>{
      const diff=signedAzDiff(d.az,center);
      if(Math.abs(diff)>profile.hFov/2) return '';
      const x=500+(diff/(profile.hFov/2))*500;
      return `<text class="dir" x="${x.toFixed(1)}" y="410">${d.label}</text><text class="deg" x="${x.toFixed(1)}" y="428">${Math.round(norm360(d.az))}°</text>`;
    }).join('');
  }
  if(panoramaHeading) panoramaHeading.textContent=`${Math.round(center)}° (${directionName(center)})`;
  if(panoramaPitchLabel){
    const signed=panPitchDeg>=0?`+${panPitchDeg.toFixed(1)}`:panPitchDeg.toFixed(1);
    panoramaPitchLabel.textContent=`Pitch ${signed}°`;
  }
  if(skyPhoto){
    const pct=`${(center/360)*100}% center`;
    if(skyPhoto.dataset.isNight==='1'){
      const nightPct=20+((center/360)*60);
      skyPhoto.style.backgroundPosition=`center center, ${nightPct.toFixed(2)}% center`;
    }else{
      skyPhoto.style.backgroundPosition=pct;
    }
  }
}

function altitudeTickStepForFov(verticalFovDeg){
  if(verticalFovDeg<=18) return 2;
  if(verticalFovDeg<=34) return 5;
  return 10;
}

function renderPanoramaAltitudeAxis(){
  if(!panoramaOverlaySvg) return;
  const profile=getProjectionProfile().panorama;
  const verticalFov=350/profile.yScale;
  const step=altitudeTickStepForFov(verticalFov);
  const axisX=18;

  let axisGroup=document.getElementById('panoramaAltitudeAxis');
  if(!axisGroup){
    axisGroup=document.createElementNS('http://www.w3.org/2000/svg','g');
    axisGroup.id='panoramaAltitudeAxis';
    panoramaOverlaySvg.appendChild(axisGroup);
  }

  let html='';
  html += `<line x1="${axisX}" y1="24" x2="${axisX}" y2="500" stroke="rgba(210,230,250,.75)" stroke-width="1.2"/>`;

  for(let alt=0; alt<=90; alt+=step){
    const y=430-((alt-panPitchDeg)*profile.yScale);
    if(y<20 || y>505) continue;
    html += `<line x1="${axisX}" y1="${y.toFixed(1)}" x2="${(axisX+10).toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(210,230,250,.82)" stroke-width="1"/>`;
    html += `<text x="${(axisX+14).toFixed(1)}" y="${(y+5).toFixed(1)}" fill="#d7e8fb" font-size="14" font-weight="900">${alt}°</text>`;
  }

  const y0=430-((0-panPitchDeg)*profile.yScale);
  if(y0>=20 && y0<=505){
    html += `<text x="${(axisX+46).toFixed(1)}" y="${(y0-7).toFixed(1)}" fill="#8fc8ff" font-size="12" font-weight="900">nivel mar</text>`;
  }

  axisGroup.innerHTML=html;
}

function renderInclinationAltitudeAxis(cameraAlt,skyScale){
  if(!inclinationSvg) return;
  const verticalFov=(480*0.85-24)/skyScale;
  const step=altitudeTickStepForFov(verticalFov);
  const axisX=16;
  const cy=240;

  let axisGroup=document.getElementById('inclAltitudeAxis');
  if(!axisGroup){
    axisGroup=document.createElementNS('http://www.w3.org/2000/svg','g');
    axisGroup.id='inclAltitudeAxis';
    inclinationSvg.appendChild(axisGroup);
  }

  let html='';
  html += `<line x1="${axisX}" y1="24" x2="${axisX}" y2="456" stroke="rgba(210,230,250,.78)" stroke-width="1.2"/>`;

  for(let alt=0; alt<=90; alt+=step){
    const y=cy-((alt-cameraAlt)*skyScale);
    if(y<20 || y>460) continue;
    html += `<line x1="${axisX}" y1="${y.toFixed(1)}" x2="${(axisX+10).toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(210,230,250,.84)" stroke-width="1"/>`;
    html += `<text x="${(axisX+14).toFixed(1)}" y="${(y+5).toFixed(1)}" fill="#d7e8fb" font-size="14" font-weight="900">${alt}°</text>`;
  }

  const y0=cy-((0-cameraAlt)*skyScale);
  if(y0>=20 && y0<=460){
    html += `<text x="${(axisX+50).toFixed(1)}" y="${(y0-7).toFixed(1)}" fill="#8fc8ff" font-size="12" font-weight="900">nivel mar</text>`;
  }

  axisGroup.innerHTML=html;
}

function updateSky(){
  const min=Number(slider.min),max=Number(slider.max),val=Number(slider.value),t=(val-min)/(max-min),label=minutesToLabel(val);
  if(selectedTime) selectedTime.textContent=label;
  if(thumbLabel){
    thumbLabel.textContent=label;
    thumbLabel.style.left=`${t*100}%`;
  }

  const dateObj=dateForSliderMinutes(val);
  if(viewTerrain && viewTerrain.classList.contains('active')){
    updateTerrainView();
  }
  const gcEq=galToEq(0,0);
  const gcAA=eqToAltAz(gcEq.ra,gcEq.dec,dateObj);
  const mw=buildGalacticPlane(dateObj);
  renderInclinationView(dateObj,gcAA);

  const gcAltText=`${Math.max(0,gcAA.alt).toFixed(1)}°`;
  const gcAzText=`${Math.round(gcAA.az)}° (${directionName(gcAA.az)})`;
  const mwMaxAltText=`${mw.maxAlt.toFixed(1)}°`;
  const mwInclinationText=`${mw.inclination.toFixed(0)}°`;
  if(gcAlt) gcAlt.textContent=gcAltText;
  if(gcAz) gcAz.textContent=gcAzText;
  if(mwMaxAlt) mwMaxAlt.textContent=mwMaxAltText;
  if(mwInclination) mwInclination.textContent=mwInclinationText;
  setStatValues(gcAltValues,gcAltText);
  setStatValues(gcAzValues,gcAzText);
  setStatValues(mwMaxAltValues,mwMaxAltText);
  setStatValues(mwInclinationValues,mwInclinationText);

  const x=80+t*840;
  if(nowLine){nowLine.setAttribute('x1',x); nowLine.setAttribute('x2',x);}
  if(nowAltitude){nowAltitude.textContent=`${Math.round(Math.max(0,gcAA.alt))}°`; nowAltitude.setAttribute('x',x+12);}

  const gcP=projectPanorama(gcAA.az,gcAA.alt);
  movePanMarker(gcMarker,gcP,515,319);

  const astro=window.ASTRO_DATA||{};
  const vlRiseDate=dateForTimeLabel(astro.vlRise,false);
  if(visState.vlMarkers){
    if(vlRiseMarker360 && vlRiseDate){
      const fallbackRiseAz=Number.isFinite(Number(astro.vlRiseAz)) ? Number(astro.vlRiseAz) : 124;
      const vlRiseAz=estimateMilkyWayRiseAz(vlRiseDate,fallbackRiseAz);
      placeEventMarker360(vlRiseMarker360,vlRiseAz,astro.vlRise);
      if(vlRiseTailMarker360){
        const tailRiseAz=estimateMilkyWayFrontCrossAz(vlRiseDate,vlRiseAz);
        placeEventMarker360(vlRiseTailMarker360,tailRiseAz,astro.vlRise);
      }
    }
  }else{
    setMarkerVisibility(vlRiseMarker360,false);
    setMarkerVisibility(vlRiseTailMarker360,false);
  }
  const vlSetDate=dateForTimeLabel(astro.vlSet,false);
  if(visState.vlMarkers){
    if(vlSetMarker360 && vlSetDate){
      const fallbackSetAz=Number.isFinite(Number(astro.vlSetAz)) ? Number(astro.vlSetAz) : 185;
      const vlSetAz=estimateMilkyWayCrossAz(vlSetDate,fallbackSetAz);
      placeEventMarker360(vlSetMarker360,vlSetAz,astro.vlSet);
      // vlSetMarker360: extremo del Centro Galactico ("Ocultacion VL");
      // vlSetFrontMarker360: el cruce opuesto del plano galactico ("Ocultacion cola VL").
      if(vlSetFrontMarker360){
        const frontAz=estimateMilkyWayFrontCrossAz(vlSetDate,vlSetAz);
        placeEventMarker360(vlSetFrontMarker360,frontAz,astro.vlSet);
      }
    }
  }else{
    setMarkerVisibility(vlSetMarker360,false);
    setMarkerVisibility(vlSetFrontMarker360,false);
  }
  const gcRiseDate=dateForTimeLabel(astro.gcRise,false);
  if(visState.gcMarkers){
    if(gcRiseMarker360 && gcRiseDate){
      const gcEq=galToEq(0,0);
      const gcRiseAA=eqToAltAz(gcEq.ra,gcEq.dec,gcRiseDate);
      placeEventMarker360(gcRiseMarker360,gcRiseAA.az,astro.gcRise);
    }
  }else{
    setMarkerVisibility(gcRiseMarker360,false);
  }
  const gcSetDate=dateForTimeLabel(astro.gcSet,false);
  if(visState.gcMarkers){
    if(gcSetMarker360 && gcSetDate){
      const gcEq=galToEq(0,0);
      const gcSetAA=eqToAltAz(gcEq.ra,gcEq.dec,gcSetDate);
      placeEventMarker360(gcSetMarker360,gcSetAA.az,astro.gcSet);
    }
  }else{
    setMarkerVisibility(gcSetMarker360,false);
  }
  const mwRiseSliderValue=timeLabelToSliderValue(astro.vlRise);
  const mwSetSliderValue=timeLabelToSliderValue(astro.vlSet);
  const beforeRise=mwRiseSliderValue!==null && val<mwRiseSliderValue;
  const afterSet=mwSetSliderValue!==null && val>=mwSetSliderValue;
  const mwVisibleNow=!(beforeRise || afterSet);
  const mwOpacity=mwVisibleNow ? 0.78 : 0.3;

  if(mwPlanePath) mwPlanePath.setAttribute('d',mw.panD);
  if(mwPlane360Path) mwPlane360Path.setAttribute('d',mw.skyD);
  if(visState.mwPath){
    if(mwPlanePath){mwPlanePath.style.display=''; mwPlanePath.style.opacity=String(mwOpacity);}
    if(mwPlane360Path){mwPlane360Path.style.display=''; mwPlane360Path.style.opacity=String(mwOpacity);}
  }else{
    if(mwPlanePath) mwPlanePath.style.display='none';
    if(mwPlane360Path) mwPlane360Path.style.display='none';
  }
  setMarkerVisibility(mwMarker,mw.markerVisible);
  if(mwMarker) mwMarker.style.opacity=String(mwOpacity);
  if(mw.markerVisible) mwMarker.setAttribute('transform',`translate(${mw.markerX-250}, ${mw.markerY-430})`);

  const solarPath=buildBodyPath('sun',dateObj);
  const lunarPath=buildBodyPath('moon',dateObj);
  if(visState.sunPath){
    if(sunPath){sunPath.setAttribute('d',solarPath.panD); sunPath.style.display='';}
    if(sunPath360){sunPath360.setAttribute('d',solarPath.skyD); sunPath360.style.display='';}
  }else{
    if(sunPath) sunPath.style.display='none';
    if(sunPath360) sunPath360.style.display='none';
  }

  if(visState.moonPath){
    if(moonPath){moonPath.setAttribute('d',lunarPath.panD); moonPath.style.display='';}
    if(moonPath360){moonPath360.setAttribute('d',lunarPath.skyD); moonPath360.style.display='';}
  }else{
    if(moonPath) moonPath.style.display='none';
    if(moonPath360) moonPath360.style.display='none';
  }

  const sunAA=bodyAltAz('sun',dateObj);
  const sunP=projectPanorama(sunAA.az,sunAA.alt);
  const isNightSky=updateSky360Background(val,sunAA.alt);
  renderStarField(dateObj,sunAA.alt,isNightSky);
  renderMilkyWayImage(dateObj,sunAA.alt,isNightSky);
  movePanMarker(sunPositionMarker,sunP,710,430);
  move360Marker(sunPosition360,project360(sunAA.az,sunAA.alt));

  const sunriseDate=dateForTimeLabel(astro.sunrise,false);
  const sunsetDate=dateForTimeLabel(astro.sunset,false);
  const moonriseDate=dateForTimeLabel(astro.moonRise,false);
  const moonsetDate=dateForTimeLabel(astro.moonSet,false);

  if(visState.sunMarkers){
    if(sunriseDate){
      const aa=bodyAltAz('sun',sunriseDate);
      movePanMarker(sunriseMarker,projectPanorama(aa.az,0.1),710,430);
      move360Marker(sunriseMarker360,project360(aa.az,0.1));
    }else{setMarkerVisibility(sunriseMarker,false); setMarkerVisibility(sunriseMarker360,false);}
    if(sunsetDate){
      const aa=bodyAltAz('sun',sunsetDate);
      movePanMarker(sunsetMarker,projectPanorama(aa.az,0.1),710,430);
      move360Marker(sunsetMarker360,project360(aa.az,0.1));
    }else{setMarkerVisibility(sunsetMarker,false); setMarkerVisibility(sunsetMarker360,false);}
  }else{
    setMarkerVisibility(sunriseMarker,false); setMarkerVisibility(sunriseMarker360,false);
    setMarkerVisibility(sunsetMarker,false); setMarkerVisibility(sunsetMarker360,false);
  }

  if(visState.moonMarkers){
    if(moonriseDate){
      const aa=bodyAltAz('moon',moonriseDate);
      movePanMarker(moonriseMarker,projectPanorama(aa.az,0.1),710,430);
      move360Marker(moonriseMarker360,project360(aa.az,0.1));
    }else{setMarkerVisibility(moonriseMarker,false); setMarkerVisibility(moonriseMarker360,false);}
    if(moonsetDate){
      const aa=bodyAltAz('moon',moonsetDate);
      movePanMarker(moonsetMarker,projectPanorama(aa.az,0.1),710,430);
      move360Marker(moonsetMarker360,project360(aa.az,0.1));
    }else{setMarkerVisibility(moonsetMarker,false); setMarkerVisibility(moonsetMarker360,false);}
  }else{
    setMarkerVisibility(moonriseMarker,false); setMarkerVisibility(moonriseMarker360,false);
    setMarkerVisibility(moonsetMarker,false); setMarkerVisibility(moonsetMarker360,false);
  }

  if(moonDot){
    const moonAA=bodyAltAz('moon',dateObj);
    const moonP=projectPanorama(moonAA.az,moonAA.alt);
    if(moonP.visible){
      moonDot.setAttribute('cx',moonP.x);
      moonDot.setAttribute('cy',moonP.y);
      moonDot.style.display='';
    }else{
      moonDot.style.display='none';
    }
  }

  if(moonPositionMarker){
    const moonAA=bodyAltAz('moon',dateObj);
    const moonP=projectPanorama(moonAA.az,moonAA.alt);
    movePanMarker(moonPositionMarker,moonP,710,430);
  }

  if(moonPosition360){
    const moonAA=bodyAltAz('moon',dateObj);
    move360Marker(moonPosition360,project360(moonAA.az,moonAA.alt));
  }

  if(nowMarker360){
    const az=gcAA.az,rad=deg2rad(az-90),cx=320,cy=320,r=238,x2=cx+r*Math.cos(rad),y2=cy+r*Math.sin(rad);
    nowMarker360.querySelector('line').setAttribute('x2',x2);
    nowMarker360.querySelector('line').setAttribute('y2',y2);
    nowMarker360.querySelector('circle').setAttribute('cx',x2);
    nowMarker360.querySelector('circle').setAttribute('cy',y2);
  }

  renderObjectLayers(dateObj);
  renderHorizonProfilePanorama();
  renderPanoramaAltitudeAxis();
  updatePanoramaLabels();
  updateDirections360();
}

let skyUpdateQueued=false;
function queueSkyUpdate(){
  if(skyUpdateQueued) return;
  skyUpdateQueued=true;
  requestAnimationFrame(()=>{
    skyUpdateQueued=false;
    updateSky();
  });
}

function stopAutoPlay(){
  if(!autoPlay || !timer) return;
  autoPlay.checked=false;
  clearInterval(timer);
  timer=null;
}

function jumpToSliderValue(rawValue){
  if(!slider) return;
  const min=Number(slider.min);
  const max=Number(slider.max);
  const parsed=Number(rawValue);
  if(!Number.isFinite(parsed) || !Number.isFinite(min) || !Number.isFinite(max)) return;
  const clamped=Math.max(min,Math.min(max,Math.round(parsed)));
  slider.value=String(clamped);
  stopAutoPlay();
  queueSkyUpdate();
}

if(slider){
  slider.addEventListener('input',queueSkyUpdate);
  slider.addEventListener('pointerdown',()=>stopAutoPlay());
}

const dateInput=document.getElementById('date');
if(dateInput){
  dateInput.addEventListener('change',()=>{
    const form=dateInput.form;
    if(form) form.requestSubmit ? form.requestSubmit() : form.submit();
  });
}

document.addEventListener('click',event=>{
  const trigger=event.target instanceof Element ? event.target.closest('.time-jump-link[data-slider-target]') : null;
  if(!trigger) return;
  event.preventDefault();
  jumpToSliderValue(trigger.getAttribute('data-slider-target'));
});

function getDaySliderBaseDate(){
  const base=(window.ASTRO_DATA&&window.ASTRO_DATA.dayBaseDate)
    ? window.ASTRO_DATA.dayBaseDate
    : new Date().toISOString().slice(0,10);
  const [y,m,d]=base.split('-').map(Number);
  return new Date(y,m-1,d);
}

// Day slider event listeners
if(daySlider){
  daySlider.addEventListener('input',()=>{
    const todayObj=getDaySliderBaseDate();
    const offset=Number(daySlider.value);
    const selectedDate=new Date(todayObj);
    selectedDate.setDate(selectedDate.getDate()+offset);
    const dateStr=selectedDate.toLocaleDateString('es-ES',{day:'2-digit',month:'2-digit'});
    if(dayThumbLabel) dayThumbLabel.textContent=dateStr;
  });
  daySlider.addEventListener('input',()=>{
    if(dayThumbLabel) dayThumbLabel.style.opacity='1';
  });
  daySlider.addEventListener('change',()=>{
    if(dayThumbLabel) dayThumbLabel.style.opacity='0';
    const todayObj=getDaySliderBaseDate();
    const offset=Number(daySlider.value);
    const selectedDate=new Date(todayObj);
    selectedDate.setDate(selectedDate.getDate()+offset);
    const newDateStr=selectedDate.toISOString().slice(0,10);
    const currentTime=slider?Number(slider.value):1650;
    const t=currentTime-1440;
    const currentPlan=getCurrentPlanningData();
    if(currentPlan){
      window.location.href=buildPlanningUrl({...currentPlan,date:newDateStr,t});
    }else{
      window.location.href=`?date=${newDateStr}&t=${t}`;
    }
  });
}

if(objectSearch){
  objectSearch.addEventListener('input',()=>queueSkyUpdate());
}

document.querySelectorAll('[data-layer]').forEach(btn=>btn.addEventListener('click',()=>{
  const layer=btn.dataset.layer;
  layerState[layer]=!layerState[layer];
  btn.classList.toggle('active',layerState[layer]);
  queueSkyUpdate();
}));

speedButtons.forEach(btn=>btn.addEventListener('click',()=>{
  speedButtons.forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  speed=Number(btn.dataset.speed);
}));

if(autoPlay && slider){
  autoPlay.addEventListener('change',()=>{
    if(autoPlay.checked){
      clearInterval(timer);
      timer=setInterval(()=>{
        let v=Number(slider.value)+5*speed;
        if(v>Number(slider.max))v=Number(slider.min);
        slider.value=v;
        queueSkyUpdate();
      },180);
    }else{
      clearInterval(timer);
      timer=null;
    }
  });
}

if(skyPanel){
  let dragging=false,lastX=0,lastY=0,activePointerId=null,dragMode='azimuth';
  skyPanel.addEventListener('pointerdown',e=>{
    if(e.button!==0) return;
    if(e.target.closest('.selected-panel')) return;
    dragging=true;
    dragMode=e.ctrlKey?'pitch':'azimuth';
    activePointerId=e.pointerId;
    lastX=e.clientX;
    lastY=e.clientY;
    skyPanel.classList.add('dragging');
    skyPanel.setPointerCapture(e.pointerId);
  });
  skyPanel.addEventListener('pointermove',e=>{
    if(!dragging) return;
    const dy=e.clientY-lastY;
    const dx=e.clientX-lastX;
    lastX=e.clientX;
    lastY=e.clientY;
    if(dragMode==='pitch'){
      panPitchDeg=normalizePanPitch(panPitchDeg-dy*PAN_PITCH_DRAG_SENSITIVITY);
      saveStoredPanPitch(panPitchDeg);
    }else{
      panCenterAz=norm360(panCenterAz-dx*0.25);
    }
    queueSkyUpdate();
  });
  function endDrag(){
    dragging=false;
    dragMode='azimuth';
    skyPanel.classList.remove('dragging');
    if(activePointerId!==null && skyPanel.hasPointerCapture(activePointerId)) skyPanel.releasePointerCapture(activePointerId);
    activePointerId=null;
  }
  skyPanel.addEventListener('pointerup',endDrag);
  skyPanel.addEventListener('pointercancel',endDrag);
  skyPanel.addEventListener('lostpointercapture',endDrag);
  window.addEventListener('pointerup',endDrag);
  window.addEventListener('blur',endDrag);
}

if(skySvg360){
  const updateSky360Cursor=(ctrlPressed=false)=>{
    if(!skySvg360) return;
    if(dragging360){
      skySvg360.style.cursor=(ctrlPressed && satelliteEnabled) ? 'move' : 'grabbing';
      return;
    }
    skySvg360.style.cursor=(ctrlPressed && satelliteEnabled) ? 'move' : 'grab';
  };
  let dragging360=false,lastX360=0,activePointerId360=null;
  skySvg360.addEventListener('pointerdown',e=>{
    if(e.button!==0) return;
    dragging360=true;
    activePointerId360=e.pointerId;
    lastX360=e.clientX;
    skySvg360._lastY360=e.clientY;
    updateSky360Cursor(e.ctrlKey);
    skySvg360.setPointerCapture(e.pointerId);
  });
  skySvg360.addEventListener('pointermove',e=>{
    if(!dragging360) return;
    const dx=e.clientX-lastX360;
    const dy=e.clientY-(skySvg360._lastY360 ?? e.clientY);
    lastX360=e.clientX;
    skySvg360._lastY360=e.clientY;
    updateSky360Cursor(e.ctrlKey);
    if(e.ctrlKey && satelliteEnabled && satelliteMap){
      satelliteMap.panBy([-dx,-dy],{animate:false});
      return;
    }
    skyCenterAz=norm360(skyCenterAz+dx*0.35);
    queueSkyUpdate();
  });
  function endDrag360(){
    dragging360=false;
    skySvg360._lastY360=null;
    updateSky360Cursor(false);
    if(activePointerId360!==null && skySvg360.hasPointerCapture(activePointerId360)) skySvg360.releasePointerCapture(activePointerId360);
    activePointerId360=null;
  }
  skySvg360.addEventListener('pointerup',endDrag360);
  skySvg360.addEventListener('pointercancel',endDrag360);
  skySvg360.addEventListener('lostpointercapture',endDrag360);
  skySvg360.addEventListener('wheel',event=>{
    if(!event.ctrlKey || !satelliteEnabled || !satelliteMap) return;
    event.preventDefault();
    const delta = event.deltaY < 0 ? 1 : -1;
    const nextZoom = Math.min(19, Math.max(2, satelliteMap.getZoom() + delta));
    satelliteMap.setZoom(nextZoom);
  },{passive:false});
  window.addEventListener('pointerup',endDrag360);
  window.addEventListener('blur',endDrag360);
  window.addEventListener('keydown',e=>{ if(e.key==='Control') updateSky360Cursor(true); });
  window.addEventListener('keyup',e=>{ if(e.key==='Control') updateSky360Cursor(false); });
}

if(openConfigModalBtn){
  openConfigModalBtn.addEventListener('click',openConfigModal);
}
if(closeConfigModalBtn){
  closeConfigModalBtn.addEventListener('click',closeConfigModal);
}
const headerManualBtn=document.getElementById('headerManualBtn');
if(headerConfigBtn){
  headerConfigBtn.addEventListener('click',event=>{
    event.stopPropagation();
    toggleConfigActionMenu();
  });
}
if(saveCurrentLocationAction){
  saveCurrentLocationAction.addEventListener('click',()=>{
    closeConfigActionMenu();
    openSaveLocationNameDialog();
  });
}
if(saveCurrentPlanningAction){
  saveCurrentPlanningAction.addEventListener('click',()=>{
    closeConfigActionMenu();
    const generatedName = (() => {
      const current = getCurrentPlanningData();
      return current ? `${current.date} - ${current.locationName}` : '';
    })();
    saveCurrentPlanning({ suggestedName: generatedName, silent: false });
  });
}
if(openPlanningManagerAction){
  openPlanningManagerAction.addEventListener('click',()=>{
    closeConfigActionMenu();
    openPlanningManagerModal();
  });
}
if(confirmSaveLocationNameBtn){
  confirmSaveLocationNameBtn.addEventListener('click',saveCurrentLocationAsFavorite);
}
if(cancelSaveLocationNameBtn){
  cancelSaveLocationNameBtn.addEventListener('click',closeSaveLocationNameDialog);
}
if(cancelSaveLocationNameAction){
  cancelSaveLocationNameAction.addEventListener('click',closeSaveLocationNameDialog);
}
if(saveCurrentLocationNameInput){
  saveCurrentLocationNameInput.addEventListener('keydown',event => {
    if(event.key === 'Enter'){
      event.preventDefault();
      saveCurrentLocationAsFavorite();
    }
    if(event.key === 'Escape'){
      closeSaveLocationNameDialog();
    }
  });
}
if(openLocationsConfigAction){
  openLocationsConfigAction.addEventListener('click',()=>{
    closeConfigActionMenu();
    openConfigModal('locations');
  });
}
if(openVisualizationConfigAction){
  openVisualizationConfigAction.addEventListener('click',()=>{
    closeConfigActionMenu();
    openConfigModal('visualization');
  });
}
if(headerManualBtn){
  headerManualBtn.addEventListener('click',()=>window.location.href='manual.html');
}
if(configModal){
  // El modal solo se cierra explícitamente (botón Cerrar/Escape), no al pulsar fuera.
}
if(saveLocationNameModal){
  // El modal solo se cierra explícitamente (botón Cerrar/Escape), no al pulsar fuera.
}
if(saveConfigBtn){
  saveConfigBtn.addEventListener('click',saveConfiguration);
}
if(saveFavoriteBtn){
  saveFavoriteBtn.addEventListener('click',saveFavoriteLocation);
}
if(deleteFavoriteBtn){
  deleteFavoriteBtn.addEventListener('click',deleteFavoriteLocation);
}
if(savePlanningBtn){
  savePlanningBtn.addEventListener('click',saveCurrentPlanning);
}
if(sharePlanningBtn){
  sharePlanningBtn.addEventListener('click',shareCurrentPlanning);
}
if(deletePlanningBtn){
  deletePlanningBtn.addEventListener('click',deleteSelectedPlanning);
}
if(planningSelect){
  planningSelect.addEventListener('change',()=>{
    updatePlanningSelectDescription(planningSelect,planningSelectDescription);
    applyPlanningByName(planningSelect.value);
  });
}
if(planningManagerSelect){
  planningManagerSelect.addEventListener('change',()=>{
    updatePlanningSelectDescription(planningManagerSelect,planningManagerSelectDescription);
    if(planningManagerSelect.value){
      setPlanningStatus(`Seleccionada: ${planningManagerSelect.value}`);
    }
  });
}
if(planningNameInput){
  planningNameInput.addEventListener('keydown',event=>{
    if(event.key==='Enter'){
      event.preventDefault();
      saveCurrentPlanning();
    }
  });
}
if(configFavoritesSelect){
  configFavoritesSelect.addEventListener('change',()=>applyFavoriteSelection(configFavoritesSelect.value));
}
if(favoriteLocationSelect){
  favoriteLocationSelect.addEventListener('change',()=>openFavoriteSelection(favoriteLocationSelect.value));
}
if(renamePlanningBtn){
  renamePlanningBtn.addEventListener('click',openPlanningRenameModal);
}
if(deletePlanningManagerBtn){
  deletePlanningManagerBtn.addEventListener('click',()=>deleteSelectedPlanning(planningManagerSelect ? planningManagerSelect.value : ''));
}
if(sharePlanningManagerBtn){
  sharePlanningManagerBtn.addEventListener('click',async()=>{
    const selectedName=planningManagerSelect ? planningManagerSelect.value : '';
    const plan=savedPlannings.find(item => item.name === selectedName);
    if(!plan){
      setPlanningStatus('Selecciona una planificación para compartir.');
      return;
    }
    await shareCurrentPlanning(plan);
  });
}
if(closePlanningManagerModalBtn){
  closePlanningManagerModalBtn.addEventListener('click',closePlanningManagerModal);
}
if(planningRenameModal){
  // El modal solo se cierra explícitamente (botón Cerrar/Escape), no al pulsar fuera.
}
if(confirmPlanningRenameBtn){
  confirmPlanningRenameBtn.addEventListener('click',renameSelectedPlanning);
}
if(cancelPlanningRenameBtn){
  cancelPlanningRenameBtn.addEventListener('click',closePlanningRenameModal);
}
if(cancelPlanningRenameAction){
  cancelPlanningRenameAction.addEventListener('click',closePlanningRenameModal);
}
if(planningRenameInput){
  planningRenameInput.addEventListener('keydown',event=>{
    if(event.key==='Enter'){
      event.preventDefault();
      renameSelectedPlanning();
    }
    if(event.key==='Escape') closePlanningRenameModal();
  });
}
if(planningManagerModal){
  // El modal solo se cierra explícitamente (botón Cerrar/Escape), no al pulsar fuera.
}
if(configSvgFileInput){
  configSvgFileInput.addEventListener('change',()=>{
    const file=configSvgFileInput.files && configSvgFileInput.files[0];
    if(file){
      updateCurrentHorizonHint(`${PEAKFINDER_FILE} · nuevo fichero seleccionado: ${file.name}`);
    }else{
      updateCurrentHorizonHint(PEAKFINDER_FILE);
    }
  });
}
if(focalPresetSelects.length){
  syncFocalPresetSelects(FOCAL_PRESET);
  for(const select of focalPresetSelects){
    select.addEventListener('change',()=>{
      FOCAL_PRESET=normalizeFocalPreset(select.value);
      syncFocalPresetSelects(FOCAL_PRESET);
      if(window.ASTRO_DATA) window.ASTRO_DATA.focalPreset=FOCAL_PRESET;
      queueSkyUpdate();
    });
  }
}
if(satelliteLayerToggle){
  satelliteLayerToggle.addEventListener('change',()=>setSatelliteLayerEnabled(satelliteLayerToggle.checked));
}
if(horizonLayerToggle){
  horizonLayerToggle.addEventListener('change',()=>setHorizonLayerEnabled(horizonLayerToggle.checked));
}
if(satZoomIn){
  satZoomIn.addEventListener('click',()=>{
    if(satelliteEnabled && satelliteMap) satelliteMap.setZoom(Math.min(19,satelliteMap.getZoom()+1));
  });
}
if(satZoomOut){
  satZoomOut.addEventListener('click',()=>{
    if(satelliteEnabled && satelliteMap) satelliteMap.setZoom(Math.max(2,satelliteMap.getZoom()-1));
  });
}
document.querySelectorAll('[data-config-view]').forEach(tab => {
  tab.addEventListener('click',()=>setConfigView(tab.dataset.configView || 'locations'));
});

document.addEventListener('click',event => {
  const target=event.target;
  if(!(target instanceof Element)) return;
  if(configActionMenu && configActionMenu.classList.contains('open')){
    const clickedTrigger=target.closest('#headerConfigBtn');
    const clickedMenu=target.closest('#configActionMenu');
    if(!clickedTrigger && !clickedMenu){
      closeConfigActionMenu();
    }
  }
});

if(configAddressSearchBtn){
  configAddressSearchBtn.addEventListener('click',searchAddressAndMoveMap);
}
if(configAddressSearchInput){
  configAddressSearchInput.addEventListener('keydown',e=>{
    if(e.key==='Enter'){
      e.preventDefault();
      searchAddressAndMoveMap();
    }
  });
}
if(headerAddressSearchBtn){
  headerAddressSearchBtn.addEventListener('click',searchAddressInHeader);
}
if(headerAddressSearchInput){
  headerAddressSearchInput.addEventListener('keydown',e=>{
    if(e.key==='Enter'){
      e.preventDefault();
      searchAddressInHeader();
    }
  });
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && configModal && configModal.classList.contains('open')) closeConfigModal();
});

ensureValidCoordinates();
setHorizonLayerEnabled(localStorage.getItem('horizonLayer360')!=='0');
setSatelliteLayerEnabled(localStorage.getItem('satelliteLayer360')==='1');

// Load and wire up visibility settings
(function initVisibilitySettings(){
  const keys=['gcMarkers','sunMarkers','sunPath','moonMarkers','moonPath','vlMarkers','mwPath','mwImage','autoSpeed'];
  const configSettings=window.ASTRO_DATA && window.ASTRO_DATA.visualizationSettings;
  if(configSettings && typeof configSettings==='object'){
    keys.forEach(k=>{ if(k in configSettings) visState[k]=!!configSettings[k]; });
  }
  const raw=localStorage.getItem('chartVisibility');
  if(raw){
    try{
      const saved=JSON.parse(raw);
      keys.forEach(k=>{ if(k in saved) visState[k]=!!saved[k]; });
    }catch(e){}
  }
  const checkboxMap={
    gcMarkers: document.getElementById('visGcMarkers'),
    sunMarkers: document.getElementById('visSunMarkers'),
    sunPath:    document.getElementById('visSunPath'),
    moonMarkers:document.getElementById('visMoonMarkers'),
    moonPath:   document.getElementById('visMoonPath'),
    vlMarkers:  document.getElementById('visVlMarkers'),
    mwPath:     document.getElementById('visMwPath'),
    mwImage:    document.getElementById('visMwImage'),
    autoSpeed:  document.getElementById('visAutoSpeed'),
  };
  const autoSpeedRow=document.getElementById('autoSpeedRow');
  const applyAutoSpeedVisibility=()=>{
    if(autoSpeedRow) autoSpeedRow.style.display=visState.autoSpeed?'':'none';
  };
  // Sync checkbox states from loaded values
  keys.forEach(k=>{ if(checkboxMap[k]) checkboxMap[k].checked=visState[k]; });
  // Listen for changes
  keys.forEach(k=>{
    const cb=checkboxMap[k];
    if(!cb) return;
    cb.addEventListener('change',()=>{
      visState[k]=cb.checked;
      localStorage.setItem('chartVisibility',JSON.stringify(visState));
      if(k==='autoSpeed') applyAutoSpeedVisibility();
      queueSkyUpdate();
    });
  });
  applyAutoSpeedVisibility();
})();

setView(localStorage.getItem('selectedView')||'360');
setMobileAppTab(localStorage.getItem('mobileAppTab')||'summary');
initPlannings();
void loadFavoriteLocationsFallback();
updateTerrainView();
updateTimelineLabelPositions();
updateTimelineSegments();
updateSky();
loadHorizonProfile();
