import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateUrlDto } from './dto/create-url.dto';
import { UpdateUrlDto } from './dto/update-url.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { Url } from './entities/url.entity';
import { ObjectId } from 'mongodb';

@Injectable()
export class UrlService {

  constructor(
    @InjectRepository(Url)
    private readonly urlRepository: MongoRepository<Url>, 
  ) {}  

  async create(createUrlDto: CreateUrlDto) {

  if (!createUrlDto || !createUrlDto.originalUrl) throw new BadRequestException('Original url is required');
 
  const shortCode = this.shortenUrl(createUrlDto.originalUrl, 6);
  
  const urlData = this.urlRepository.create({
    originalUrl: createUrlDto.originalUrl,
    shortCode: shortCode,
    createdAt: new Date(),
  });
  
  return await this.urlRepository.save(urlData);
}

  async findAll() {
    return await this.urlRepository.find();
  }

  async findOne(id: string): Promise<Url> {
    const url = await this.urlRepository.findOne({ 
      where: { _id: new ObjectId(id) } as any 
    });
    
    if (!url) throw new NotFoundException('URL not found');
      
    return url;
  }

  async update(id: string, updateUrlDto: UpdateUrlDto): Promise<Url> {
    await this.urlRepository.update(new ObjectId(id), updateUrlDto);

    const updatedUrl = await this.urlRepository.findOne({ 
      where: { _id: new ObjectId(id) } as any 
    });
    
    if (!updatedUrl) throw new NotFoundException('No URL found');
    
    return updatedUrl;
  }

  async remove(id: string): Promise<void> {
    const result = await this.urlRepository.delete(new ObjectId(id));
  }

  async findOriginalUrl(shortCode: string) {
    const urlData = await this.urlRepository.findOne({ 
      where: { shortCode: shortCode } as any 
    });
    
    if (!urlData) throw new NotFoundException('Short code not found');
    
    return urlData;
  }

  shortenUrl(url: string, length: number): string {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let shortUrl = '';  
  
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      shortUrl += characters[randomIndex];
    }
    
    return shortUrl;
  }
}