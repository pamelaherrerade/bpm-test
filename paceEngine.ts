// Youtube Integration Blueprint

// Create an interface for the Running Playlist
export interface RunningTracks{
    title: string;
    bpm: number;
    run : 'easy run'| 'long run' | 'intervals' ;
    youtubeLink: string;
}

// Create the dictironary to hold the playlists
export const runningTracks: RunningTracks[] = [{
    // EASY RUN
    title: "Easy Run",
    bpm: 120,
    run: 'easy run',
    youtubeLink: "https://www.youtube.com/watch?v=example1"
},
{
    title: "Easy Run",
    bpm: 120,
    run: 'easy run',
    youtubeLink: "https://www.youtube.com/watch?v=example1"
},
{
    title: "Easy Run",
    bpm: 120,
    run: 'easy run',
    youtubeLink: "https://www.youtube.com/watch?v=example1"
},
// LONG RUN
{
    title: "Long Run",
    bpm: 140,
    run: 'long run',
    youtubeLink: "https://www.youtube.com/watch?v=example2"
},
{
    title: "Long Run",
    bpm: 140,
    run: 'long run',
    youtubeLink: "https://www.youtube.com/watch?v=example2"
},
{
    title: "Long Run",
    bpm: 140,
    run: 'long run',
    youtubeLink: "https://www.youtube.com/watch?v=example2"
},
// INTERVALS
{
    title: "Intervals",
    bpm: 180,
    run: 'intervals',
    youtubeLink: "https://www.youtube.com/watch?v=example3"
},  
{
    title: "Intervals",
    bpm: 180,
    run: 'intervals',
    youtubeLink: "https://www.youtube.com/watch?v=example3"
},
{
    title: "Intervals",
    bpm: 180,
    run: 'intervals',
    youtubeLink: "https://www.youtube.com/watch?v=example3"
}];

// Filter Function
export function getRunningTracks(runType: 'easy run' | 'long run' | 'intervals'): RunningTracks[] {
    const type = runType.toLowerCase();
    return runningTracks.filter(track => track.run === type);
}