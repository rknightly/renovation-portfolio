# HEIC to JPG image format batch conversion script for Python 3.
# You will need to have ImageMagick installed: https://www.imagemagick.org/
# Source: https://github.com/mpapazog/heic-to-jpg/tree/master

import os, subprocess

directory = '../public/img/gallery'

for filename in os.listdir(directory):
    if filename.lower().endswith(".png"): 
        print('Converting %s...' % os.path.join(directory, filename))
        subprocess.run(["magick", "%s" % filename, "%s" % (filename[0:-5] + '.jpg')])
        continue