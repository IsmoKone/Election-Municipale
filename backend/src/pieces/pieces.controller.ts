import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  UploadedFile,
  UseInterceptors,
  ParseIntPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { PiecesService } from './pieces.service';
import { extname } from 'path';
import { CreatePieceDto } from './dto/create-piece.dto';
@Controller('pieces')
export class PiecesController {

  constructor(
    private readonly piecesService: PiecesService,
  ) {}


  @Post('upload')
  @UseInterceptors(
    FileInterceptor('fichier', {

      storage: diskStorage({

        destination: './uploads/pieces',

        filename: (req, file, callback) => {

          const nomUnique =
            Date.now() +
            '-' +
            Math.round(Math.random() * 1E9);

          callback(
            null,
            nomUnique + extname(file.originalname),
          );

        },

      }),

    }),
  )
  async uploadPiece(

    @UploadedFile() fichier: Express.Multer.File,

    @Body() createPieceDto: CreatePieceDto,

  ) {

    return this.piecesService.create(
      createPieceDto,
      fichier,
    );

  }



  @Get()
  async findAll() {

    return this.piecesService.findAll();

  }



  @Get(':id')
  async findOne(
    @Param('id') id: string,
  ) {

    return this.piecesService.findOne(
      Number(id),
    );

  }

  @Get('conseiller/:id_conseiller')
async findByConseiller(
  @Param('id_conseiller', ParseIntPipe) id_conseiller: number,
) {
  return this.piecesService.findByConseiller(id_conseiller);
}

}

