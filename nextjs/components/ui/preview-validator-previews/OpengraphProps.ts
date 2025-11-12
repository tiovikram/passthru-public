type OpengraphAudioProps = {
	url: string,
	secure_url: string,
	type: string,
};

type OpengraphImageProps = {
	url: string,
	secure_url: string,
	type: string,
	width: number,
	height: number,
	alt: string,
};

type OpengraphVideoProps = {
	url: string,
	secure_url: string,
	type: string,
	width: number,
	height: number,
};

enum OpengraphDeterminer {
	Blank = "",
	A = "a",
	An = "an",
	The = "the",
	Auto = "auto",
};

export type OpengraphProps = {
	title: string,
	type: string,
	image: string,
	url: string,
	audio?: string,
	description?: string,
	determiner?: OpengraphDeterminer,
	locale?: string,
	locale_alternate?: string[],
	site_name?: string,
	video?: string | OpengraphVideoProps,
};
